const PREFIX = "enterprise:v1:";
const ROLE_LEVEL = { viewer: 1, analyst: 2, operator: 3, admin: 4 };
const json = (data, status = 200, requestId = crypto.randomUUID()) => new Response(JSON.stringify(data, null, 2), {
  status,
  headers: {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    "access-control-allow-headers": "authorization, content-type, x-request-id",
    "x-request-id": requestId,
    "x-content-type-options": "nosniff",
    "referrer-policy": "strict-origin-when-cross-origin",
    "x-frame-options": "DENY",
    "permissions-policy": "camera=(), microphone=(), geolocation=()"
  }
});
const read = async (kv, key, fallback) => {
  try { return JSON.parse(await kv.get(key)) ?? fallback; } catch { return fallback; }
};
const write = (kv, key, value, ttl) => kv.put(key, JSON.stringify(value), ttl ? { expirationTtl: ttl } : undefined);
const digest = async value => {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2, "0")).join("");
};
const same = (a, b) => {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let n = 0;
  for (let i = 0; i < a.length; i++) n |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return n === 0;
};
const clean = (v, max = 500) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
const uid = () => crypto.randomUUID();
async function audit(env, actor, action, target, details = {}) {
  const key = PREFIX + "audit";
  const retention = await read(env.STATE, PREFIX + "retention", { auditDays: 365 });
  const cutoff = Date.now() - Math.max(7, Math.min(730, Number(retention.auditDays) || 365)) * 86400000;
  const rows = (await read(env.STATE, key, [])).filter(x => Date.parse(x.at) >= cutoff);
  const previousHash = rows.length ? rows[rows.length - 1].hash : "GENESIS";
  const entry = {
    id: uid(), at: new Date().toISOString(), actor: actor.id,
    role: actor.role, action, target: clean(target, 180),
    details, previousHash
  };
  entry.hash = await digest(previousHash + JSON.stringify(entry));
  rows.push(entry);
  if (rows.length > 1000) rows.splice(0, rows.length - 1000);
  await write(env.STATE, key, rows);
  return entry;
}
async function authenticate(request, env) {
  const header = request.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token) return null;
  if (env.ADMIN_TOKEN && same(token, env.ADMIN_TOKEN)) return { id: "account-owner", role: "admin", master: true };
  const hash = await digest(token);
  const record = await read(env.STATE, PREFIX + "key:" + hash, null);
  if (!record || record.revokedAt || (record.expiresAt && Date.parse(record.expiresAt) <= Date.now())) return null;
  return { id: record.id, role: record.role, master: false, label: record.label };
}
async function limited(env, actor) {
  const minute = Math.floor(Date.now() / 60000);
  const key = PREFIX + "rate:" + actor.id + ":" + minute;
  const count = Number(await env.STATE.get(key) || 0);
  if (count >= 90) return false;
  await env.STATE.put(key, String(count + 1), { expirationTtl: 120 });
  return true;
}
async function body(request) {
  try { return await request.json(); } catch { return null; }
}
function validRole(role) { return Object.hasOwn(ROLE_LEVEL, role); }
async function auditVerify(rows) {
  let previous = rows.length ? rows[0].previousHash : "GENESIS";
  let valid = true;
  for (const row of rows) {
    const { hash, ...payload } = row;
    if (row.previousHash !== previous || await digest(row.previousHash + JSON.stringify(payload)) !== hash) valid = false;
    previous = hash;
  }
  return { valid, entries: rows.length, head: previous, model: "hash-chained KV audit trail; not immutable against account administrators" };
}
async function stateSnapshot(env) {
  return read(env.STATE, "fetcher:v1:state", { environments: {}, assets: {}, totals: {}, events: [] });
}
export async function handleEnterprise(request, env) {
  const url = new URL(request.url);
  if (!url.pathname.startsWith("/api/enterprise/")) return null;
  const requestId = request.headers.get("x-request-id") || uid();
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: { "access-control-allow-origin": "*", "access-control-allow-methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS", "access-control-allow-headers": "authorization, content-type, x-request-id", "access-control-max-age": "86400" } });
  const actor = await authenticate(request, env);
  if (!actor) return json({ error: "Authentication required", requestId }, 401, requestId);
  if (!await limited(env, actor)) return json({ error: "Rate limit exceeded", requestId }, 429, requestId);
  const path = url.pathname.slice("/api/enterprise".length);
  const requireRole = role => {
    if ((ROLE_LEVEL[actor.role] || 0) < ROLE_LEVEL[role]) return json({ error: "Insufficient role", requiredRole: role, requestId }, 403, requestId);
    return null;
  };
  const fail = (message, status = 400) => json({ error: message, requestId }, status, requestId);
  const method = request.method;

  if (path === "/overview" && method === "GET") {
    const denied = requireRole("viewer"); if (denied) return denied;
    const state = await stateSnapshot(env);
    const incidents = await read(env.STATE, PREFIX + "incidents", []);
    const keys = await read(env.STATE, PREFIX + "keys", []);
    const auditRows = await read(env.STATE, PREFIX + "audit", []);
    const open = incidents.filter(x => !["resolved", "closed"].includes(x.status));
    return json({
      generatedAt: new Date().toISOString(), actor: { id: actor.id, role: actor.role },
      environments: Object.entries(state.environments || {}).map(([host, v]) => ({ host, status: v.status || "unknown", checkedAt: v.checkedAt || null, build: v.build || null })),
      assets: Object.keys(state.assets || {}).length, events: (state.events || []).length,
      openIncidents: open.length, criticalIncidents: open.filter(x => x.severity === "critical").length,
      activeKeys: keys.filter(x => !x.revokedAt && (!x.expiresAt || Date.parse(x.expiresAt) > Date.now())).length,
      auditEntries: auditRows.length, totals: state.totals || {}
    }, 200, requestId);
  }

  if (path === "/drift" && method === "GET") {
    const denied = requireRole("analyst"); if (denied) return denied;
    const state = await stateSnapshot(env);
    const assets = Object.entries(state.assets || {}).map(([assetUrl, meta]) => {
      try { const u = new URL(assetUrl); return { host: u.hostname, path: u.pathname, hash: meta.hash, bytes: meta.bytes, checkedAt: meta.checkedAt }; } catch { return null; }
    }).filter(Boolean);
    const hosts = ["bloxd.io", "preprod.bloxd.io", "staging.bloxd.io"];
    const maps = Object.fromEntries(hosts.map(h => [h, new Map(assets.filter(a => a.host === h).map(a => [a.path, a]))]));
    const paths = [...new Set(assets.map(a => a.path))].sort();
    const rows = paths.map(path => {
      const values = Object.fromEntries(hosts.map(h => [h, maps[h].get(path) || null]));
      const hashes = hosts.map(h => values[h]?.hash || null);
      const present = hashes.filter(Boolean);
      return { path, environments: values, status: present.length < 3 ? "missing" : new Set(present).size === 1 ? "identical" : "drift" };
    });
    return json({ generatedAt: new Date().toISOString(), environments: hosts, totals: { files: rows.length, drift: rows.filter(x => x.status === "drift").length, missing: rows.filter(x => x.status === "missing").length, identical: rows.filter(x => x.status === "identical").length }, files: rows }, 200, requestId);
  }

  if (path === "/incidents" && method === "GET") {
    const denied = requireRole("viewer"); if (denied) return denied;
    return json({ incidents: await read(env.STATE, PREFIX + "incidents", []) }, 200, requestId);
  }
  if (path === "/incidents" && method === "POST") {
    const denied = requireRole("operator"); if (denied) return denied;
    const data = await body(request);
    if (!data || !["low", "medium", "high", "critical"].includes(data.severity)) return fail("A valid incident severity is required");
    const incident = {
      id: uid(), title: clean(data.title, 180), description: clean(data.description, 2000),
      severity: data.severity, status: "open", environment: clean(data.environment, 80),
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
      createdBy: actor.id, assignee: clean(data.assignee, 100), notes: []
    };
    if (!incident.title) return fail("Incident title is required");
    const rows = await read(env.STATE, PREFIX + "incidents", []);
    rows.unshift(incident); await write(env.STATE, PREFIX + "incidents", rows.slice(0, 500));
    await audit(env, actor, "incident.created", incident.id, { severity: incident.severity, environment: incident.environment });
    return json({ incident }, 201, requestId);
  }
  const incidentMatch = path.match(/^\/incidents\/([a-f0-9-]{36})$/i);
  if (incidentMatch && method === "PATCH") {
    const denied = requireRole("operator"); if (denied) return denied;
    const data = await body(request); if (!data) return fail("Invalid JSON body");
    const rows = await read(env.STATE, PREFIX + "incidents", []);
    const incident = rows.find(x => x.id === incidentMatch[1]); if (!incident) return fail("Incident not found", 404);
    if (data.status && !["open", "acknowledged", "investigating", "mitigated", "resolved", "closed"].includes(data.status)) return fail("Invalid incident status");
    if (data.severity && !["low", "medium", "high", "critical"].includes(data.severity)) return fail("Invalid incident severity");
    for (const key of ["title", "description", "status", "severity", "assignee"]) if (data[key] !== undefined) incident[key] = key === "title" ? clean(data[key], 180) : key === "description" ? clean(data[key], 2000) : key === "assignee" ? clean(data[key], 100) : data[key];
    if (data.note) incident.notes.push({ at: new Date().toISOString(), by: actor.id, text: clean(data.note, 1000) });
    incident.updatedAt = new Date().toISOString();
    await write(env.STATE, PREFIX + "incidents", rows);
    await audit(env, actor, "incident.updated", incident.id, { status: incident.status, severity: incident.severity });
    return json({ incident }, 200, requestId);
  }

  if (path === "/annotations" && method === "GET") {
    const denied = requireRole("viewer"); if (denied) return denied;
    return json({ annotations: await read(env.STATE, PREFIX + "annotations", []) }, 200, requestId);
  }
  if (path === "/annotations" && method === "POST") {
    const denied = requireRole("operator"); if (denied) return denied;
    const data = await body(request); if (!data || !clean(data.text, 1500)) return fail("Annotation text is required");
    const rows = await read(env.STATE, PREFIX + "annotations", []);
    const annotation = { id: uid(), at: new Date().toISOString(), by: actor.id, environment: clean(data.environment, 80), build: clean(data.build, 120), text: clean(data.text, 1500) };
    rows.unshift(annotation); await write(env.STATE, PREFIX + "annotations", rows.slice(0, 1000));
    await audit(env, actor, "annotation.created", annotation.id, { environment: annotation.environment });
    return json({ annotation }, 201, requestId);
  }

  if (path === "/policies" && method === "GET") {
    const denied = requireRole("viewer"); if (denied) return denied;
    return json({ policies: await read(env.STATE, PREFIX + "policies", { minimumSeverity: "low", quietHours: { enabled: false, start: "22:00", end: "07:00", timezone: "UTC" }, criticalDuringMaintenance: true }) }, 200, requestId);
  }
  if (path === "/policies" && method === "PUT") {
    const denied = requireRole("admin"); if (denied) return denied;
    const data = await body(request); if (!data) return fail("Invalid JSON body");
    const severity = ["low", "medium", "high", "critical"].includes(data.minimumSeverity) ? data.minimumSeverity : "low";
    const q = data.quietHours || {};
    const validTime = x => typeof x === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(x);
    const policies = { minimumSeverity: severity, quietHours: { enabled: q.enabled === true, start: validTime(q.start) ? q.start : "22:00", end: validTime(q.end) ? q.end : "07:00", timezone: "UTC" }, criticalDuringMaintenance: data.criticalDuringMaintenance !== false };
    await write(env.STATE, PREFIX + "policies", policies);
    await audit(env, actor, "policies.updated", "alert-policy", { minimumSeverity: severity, quietHoursEnabled: policies.quietHours.enabled });
    return json({ policies }, 200, requestId);
  }

  if (path === "/maintenance" && method === "GET") {
    const denied = requireRole("viewer"); if (denied) return denied;
    return json({ maintenance: await read(env.STATE, PREFIX + "maintenance", { enabled: false, startAt: null, endAt: null, reason: "" }) }, 200, requestId);
  }
  if (path === "/maintenance" && method === "PUT") {
    const denied = requireRole("admin"); if (denied) return denied;
    const data = await body(request); if (!data) return fail("Invalid JSON body");
    const start = data.startAt ? Date.parse(data.startAt) : NaN, end = data.endAt ? Date.parse(data.endAt) : NaN;
    if (data.enabled && (!Number.isFinite(start) || !Number.isFinite(end) || end <= start)) return fail("A valid maintenance start and end time are required");
    const maintenance = { enabled: data.enabled === true, startAt: Number.isFinite(start) ? new Date(start).toISOString() : null, endAt: Number.isFinite(end) ? new Date(end).toISOString() : null, reason: clean(data.reason, 300), updatedAt: new Date().toISOString(), updatedBy: actor.id };
    await write(env.STATE, PREFIX + "maintenance", maintenance);
    await audit(env, actor, "maintenance.updated", "maintenance-window", { enabled: maintenance.enabled, startAt: maintenance.startAt, endAt: maintenance.endAt });
    return json({ maintenance }, 200, requestId);
  }

  if (path === "/retention" && method === "GET") {
    const denied = requireRole("viewer"); if (denied) return denied;
    return json({ retention: await read(env.STATE, PREFIX + "retention", { eventDays: 90, archiveDays: 180, auditDays: 365 }) }, 200, requestId);
  }
  if (path === "/retention" && method === "PUT") {
    const denied = requireRole("admin"); if (denied) return denied;
    const data = await body(request); if (!data) return fail("Invalid JSON body");
    const bounded = (v, d, max) => Math.max(7, Math.min(max, Math.floor(Number(v) || d)));
    const retention = { eventDays: bounded(data.eventDays, 90, 365), archiveDays: bounded(data.archiveDays, 180, 730), auditDays: bounded(data.auditDays, 365, 730), updatedAt: new Date().toISOString() };
    await write(env.STATE, PREFIX + "retention", retention);
    await audit(env, actor, "retention.updated", "retention-policy", retention);
    return json({ retention }, 200, requestId);
  }

  if (path === "/approvals" && method === "GET") {
    const denied = requireRole("viewer"); if (denied) return denied;
    return json({ approvals: await read(env.STATE, PREFIX + "approvals", []) }, 200, requestId);
  }
  if (path === "/approvals" && method === "POST") {
    const denied = requireRole("operator"); if (denied) return denied;
    const data = await body(request); if (!data || !clean(data.environment, 80) || !clean(data.toBuild, 120)) return fail("Environment and target build are required");
    const rows = await read(env.STATE, PREFIX + "approvals", []);
    const item = { id: uid(), environment: clean(data.environment, 80), fromBuild: clean(data.fromBuild, 120), toBuild: clean(data.toBuild, 120), summary: clean(data.summary, 1000), status: "pending", requestedBy: actor.id, createdAt: new Date().toISOString(), approvals: [] };
    rows.unshift(item); await write(env.STATE, PREFIX + "approvals", rows.slice(0, 300));
    await audit(env, actor, "promotion.requested", item.id, { environment: item.environment, toBuild: item.toBuild });
    return json({ approval: item }, 201, requestId);
  }
  const approvalMatch = path.match(/^\/approvals\/([a-f0-9-]{36})$/i);
  if (approvalMatch && method === "PATCH") {
    const denied = requireRole("operator"); if (denied) return denied;
    const data = await body(request); if (!data || !["approve", "reject"].includes(data.decision)) return fail("Decision must be approve or reject");
    const rows = await read(env.STATE, PREFIX + "approvals", []);
    const item = rows.find(x => x.id === approvalMatch[1]); if (!item) return fail("Approval not found", 404);
    if (item.status !== "pending") return fail("Approval is already finalized", 409);
    if (item.requestedBy === actor.id) return fail("Requester cannot approve their own promotion", 409);
    if (item.approvals.some(x => x.by === actor.id)) return fail("This operator has already reviewed the request", 409);
    item.approvals.push({ by: actor.id, decision: data.decision, at: new Date().toISOString(), note: clean(data.note, 500) });
    if (data.decision === "reject") item.status = "rejected";
    else if (new Set(item.approvals.filter(x => x.decision === "approve").map(x => x.by)).size >= 2) item.status = "approved";
    item.updatedAt = new Date().toISOString();
    await write(env.STATE, PREFIX + "approvals", rows);
    await audit(env, actor, "promotion.reviewed", item.id, { decision: data.decision, status: item.status });
    return json({ approval: item, requiredApprovals: 2 }, 200, requestId);
  }

  if (path === "/audit" && method === "GET") {
    const denied = requireRole("admin"); if (denied) return denied;
    const rows = await read(env.STATE, PREFIX + "audit", []);
    return json({ verification: await auditVerify(rows), entries: rows.slice(-500).reverse() }, 200, requestId);
  }

  if (path === "/access-keys" && method === "GET") {
    const denied = requireRole("admin"); if (denied) return denied;
    const rows = await read(env.STATE, PREFIX + "keys", []);
    return json({ keys: rows.map(({ id, label, role, createdAt, expiresAt, revokedAt, createdBy }) => ({ id, label, role, createdAt, expiresAt, revokedAt, createdBy })) }, 200, requestId);
  }
  if (path === "/access-keys" && method === "POST") {
    const denied = requireRole("admin"); if (denied) return denied;
    const data = await body(request); if (!data || !validRole(data.role || "viewer")) return fail("A valid role is required");
    const raw = new Uint8Array(32); crypto.getRandomValues(raw);
    const token = "bbo_live_" + [...raw].map(x => x.toString(16).padStart(2, "0")).join("");
    const hash = await digest(token), id = uid(), days = Math.max(1, Math.min(365, Math.floor(Number(data.expiresInDays) || 90)));
    const record = { id, hash, label: clean(data.label || "API key", 100), role: data.role || "viewer", createdAt: new Date().toISOString(), expiresAt: new Date(Date.now() + days * 86400000).toISOString(), createdBy: actor.id };
    await write(env.STATE, PREFIX + "key:" + hash, record);
    const rows = await read(env.STATE, PREFIX + "keys", []); rows.unshift(record); await write(env.STATE, PREFIX + "keys", rows.slice(0, 200));
    await audit(env, actor, "access-key.created", id, { role: record.role, label: record.label, expiresAt: record.expiresAt });
    return json({ key: token, record: { id, label: record.label, role: record.role, expiresAt: record.expiresAt }, warning: "Copy this key now. It will not be shown again." }, 201, requestId);
  }
  const keyMatch = path.match(/^\/access-keys\/([a-f0-9-]{36})$/i);
  if (keyMatch && method === "DELETE") {
    const denied = requireRole("admin"); if (denied) return denied;
    const rows = await read(env.STATE, PREFIX + "keys", []), record = rows.find(x => x.id === keyMatch[1]);
    if (!record) return fail("Access key not found", 404);
    record.revokedAt = new Date().toISOString();
    await write(env.STATE, PREFIX + "keys", rows);
    await write(env.STATE, PREFIX + "key:" + record.hash, record);
    await audit(env, actor, "access-key.revoked", record.id, { role: record.role });
    return json({ revoked: true, id: record.id }, 200, requestId);
  }

  return fail("Enterprise endpoint not found", 404);
}
