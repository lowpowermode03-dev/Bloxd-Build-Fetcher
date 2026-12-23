import { runAdvancedChecks, getAdvancedStats } from "./advanced-monitor.js";
import { handleEnterprise } from "./enterprise.js";
const DEFAULT_TARGETS = ["https://bloxd.io", "https://preprod.bloxd.io", "https://staging.bloxd.io"];
const STATE_KEY = "fetcher:v1:state";
const QUEUE_KEY = "fetcher:v1:queue";
const BUILD_CYCLE_KEY = "fetcher:v1:last-build-cycle";
const BUILD_LOCK_KEY = "fetcher:v1:build-cycle-lock";
const UA = "Bloxd-Build-Fetcher/1.0 (+Cloudflare Worker)";

const json = (data, status = 200) => new Response(JSON.stringify(data, null, 2), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "access-control-allow-origin": "*" }
});
const now = () => new Date().toISOString();
const sha256 = async bytes => {
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map(x => x.toString(16).padStart(2, "0")).join("");
};
const toBase64 = bytes => {
  const view = new Uint8Array(bytes);
  let binary = "";
  for (let i = 0; i < view.length; i += 0x8000) binary += String.fromCharCode(...view.subarray(i, i + 0x8000));
  return btoa(binary);
};
const read = async (kv, key, fallback) => {
  try { return JSON.parse(await kv.get(key)) ?? fallback; } catch { return fallback; }
};
const safeUrl = (raw, base) => {
  try {
    const u = new URL(raw, base);
    if (!["http:", "https:"].includes(u.protocol)) return null;
    if (["localhost", "127.0.0.1", "::1"].includes(u.hostname)) return null;
    if (/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(u.hostname)) return null;
    u.hash = "";
    return u.href;
  } catch { return null; }
};
const isAsset = u => /\.(?:m?js|css|wasm|json|png|jpe?g|webp|avif|gif|svg|woff2?|ttf|otf|mp4|webm|mp3|ogg|glb|gltf|bin)(?:$|\?)/i.test(u)
  || /\/static\/(?:js|css|media|assets)\//i.test(u);

function discover(text, base) {
  const found = new Set();
  const add = raw => { const u = safeUrl(raw, base); if (u && isAsset(u)) found.add(u); };
  for (const m of text.matchAll(/(?:src|href|poster|data-src)\s*=\s*["']([^"'<>]+)["']/gi)) add(m[1]);
  for (const m of text.matchAll(/(?:import\s*\(|import\s+[^;]*?from\s*|url\s*\()\s*["']([^"'()]+)["']/gi)) add(m[1]);
  for (const m of text.matchAll(/["']((?:https?:)?\/\/[^"'\s]+|\/[^"'\s]+\.(?:m?js|css|wasm|json|png|jpe?g|webp|svg|woff2?)(?:\?[^"'\s]*)?)["']/gi)) add(m[1]);
  // Webpack-style dynamic chunk maps and named Bloxd chunks.
  for (const m of text.matchAll(/["']([^"'\s]+\.(?:chunk\.js|chunk\.css|wasm))["']/gi)) add(m[1]);
  return [...found];
}

async function fetchText(url, maxBytes, timeout = 15000) {
  const res = await fetch(url, { headers: { "user-agent": UA, "cache-control": "no-cache" }, redirect: "follow", signal: AbortSignal.timeout(timeout) });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const declared = Number(res.headers.get("content-length") || 0);
  if (declared > maxBytes) throw new Error("Asset exceeds size limit");
  const buf = await res.arrayBuffer();
  if (buf.byteLength > maxBytes) throw new Error("Asset exceeds size limit");
  return { bytes: buf, type: res.headers.get("content-type") || "application/octet-stream", finalUrl: res.url || url };
}

async function discord(env, title, lines, color = 3447003) {
  if (!env.DISCORD_BUNDLE_WEBHOOK) return false;
  const policies = await read(env.STATE, "enterprise:v1:policies", { minimumSeverity: "low", quietHours: { enabled: false }, criticalDuringMaintenance: true });
  const maintenance = await read(env.STATE, "enterprise:v1:maintenance", { enabled: false });
  const severityRank = { low: 1, medium: 2, high: 3, critical: 4 };
  const severity = color === 15158332 ? "critical" : color === 16744192 ? "high" : color === 5763719 ? "low" : "medium";
  if ((severityRank[severity] || 1) < (severityRank[policies.minimumSeverity] || 1)) return false;
  const nowMs = Date.now();
  const inMaintenance = maintenance.enabled && Date.parse(maintenance.startAt) <= nowMs && Date.parse(maintenance.endAt) > nowMs;
  if (inMaintenance && !(severity === "critical" && policies.criticalDuringMaintenance !== false)) return false;
  const quiet = policies.quietHours || {};
  if (quiet.enabled && severity !== "critical") {
    const hm = new Date().toISOString().slice(11, 16);
    const start = quiet.start || "22:00", end = quiet.end || "07:00";
    const isQuiet = start <= end ? hm >= start && hm < end : hm >= start || hm < end;
    if (isQuiet) return false;
  }
  const res = await fetch(env.DISCORD_BUNDLE_WEBHOOK, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ username: "Bloxd Build Fetcher", embeds: [{ title, description: lines.join("\n").slice(0, 3800), color, timestamp: now() }], allowed_mentions: { parse: ["everyone"] } })
  });
  if (!res.ok) throw new Error("Discord webhook returned HTTP " + res.status);
  return true;
}

async function enqueueTarget(env, target, state) {
  const res = await fetch(target, { headers: { "user-agent": UA, "cache-control": "no-cache" }, redirect: "follow", signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error("Homepage HTTP " + res.status);
  const html = await res.text();
  const base = res.url || target;
  const main = html.match(/<script[^>]+src=["']([^"']*\/static\/js\/[^"']*\.js)["']/i);
  const assets = discover(html, base);
  if (main) {
    const u = safeUrl(main[1], base);
    if (u) assets.unshift(u);
  }
  const unique = [...new Set(assets)];
  const q = await read(env.STATE, QUEUE_KEY, []);
  const existing = new Set(q.map(x => x.url));
  const host = new URL(target).hostname;
  const added = unique.filter(url => !existing.has(url)).map(url => ({ url, host, queuedAt: now(), attempts: 0 }));
  await env.STATE.put(QUEUE_KEY, JSON.stringify([...q, ...added].slice(-5000)));
  state.environments[host] = { checkedAt: now(), homepage: base, discovered: unique.length, build: main?.[1]?.split("/").pop() || null, status: "ok" };
  return { host, count: unique.length, added: added.length, build: state.environments[host].build };
}

async function dispatchArchive(env, changed) {
  if (!changed.length) return { dispatched: false, reason: "no changes" };
  if (!env.GITHUB_TOKEN) return { dispatched: false, reason: "GITHUB_TOKEN secret is not configured" };
  const response = await fetch("https://api.github.com/repos/lowpowermode03-dev/Bloxd-Build-Fetcher/dispatches", {
    method: "POST",
    headers: {
      "authorization": "Bearer " + env.GITHUB_TOKEN,
      "accept": "application/vnd.github+json",
      "content-type": "application/json",
      "x-github-api-version": "2022-11-28",
      "user-agent": "Bloxd-Build-Fetcher"
    },
    body: JSON.stringify({
      event_type: "bloxd-build-changed",
      client_payload: { changed_assets: changed.length, detected_at: now() }
    }),
    signal: AbortSignal.timeout(10000)
  });
  if (response.status !== 204) throw new Error("GitHub dispatch returned HTTP " + response.status);
  return { dispatched: true };
}

async function scan(env, trigger = "scheduled") {
  const state = await read(env.STATE, STATE_KEY, { startedAt: now(), environments: {}, assets: {}, totals: { fetched: 0, changed: 0, failed: 0 }, events: [] });
  const targets = (env.TARGETS || DEFAULT_TARGETS.join(",")).split(",").map(x => x.trim()).filter(Boolean);
  const results = [];
  const scanProblems = [];
  for (const target of targets) {
    try { results.push({ ok: true, ...(await enqueueTarget(env, target, state)) }); }
    catch (e) {
      const host = (() => { try { return new URL(target).hostname; } catch { return target; } })();
      state.environments[host] = { checkedAt: now(), status: "error", error: String(e.message || e).slice(0, 300) };
      const problem = host + ": " + String(e.message || e).slice(0, 220);
      scanProblems.push(problem);
      results.push({ ok: false, host, error: String(e.message || e) });
    }
  }
  const q = await read(env.STATE, QUEUE_KEY, []);
  const limit = Math.max(1, Math.min(100, Number(env.ASSET_LIMIT_PER_RUN || 18)));
  const maxBytes = Math.max(1024, Number(env.MAX_ASSET_BYTES || 12582912));
  const batch = q.splice(0, limit);
  const changed = [];
  for (const item of batch) {
    try {
      const asset = await fetchText(item.url, maxBytes);
      const hash = await sha256(asset.bytes);
      const previous = state.assets[item.url];
      let archiveKey = previous?.archiveKey || null;
      if (!previous || previous.hash !== hash) {
        const key = "assets/" + item.host + "/" + hash.slice(0, 16) + "/" + encodeURIComponent(new URL(item.url).pathname.split("/").pop() || "asset");
        archiveKey = "archive:" + key;
        await env.STATE.put(archiveKey, toBase64(asset.bytes));
        const event = { at: now(), host: item.host, url: item.url, hash, previousHash: previous?.hash || null, previousArchiveKey: previous?.archiveKey || null, bytes: asset.bytes.byteLength, archiveKey, kind: previous ? "changed" : "new" };
        state.events.unshift(event); changed.push(event);
        if (previous) state.totals.changed++; else state.totals.fetched++;
      }
      state.assets[item.url] = { hash, bytes: asset.bytes.byteLength, type: asset.type, checkedAt: now(), finalUrl: asset.finalUrl, archiveKey };
      const contentType = asset.type.toLowerCase();
      if (contentType.includes("javascript") || contentType.includes("css") || /\.(?:js|css)(?:\?|$)/i.test(item.url)) {
        const discovered = discover(new TextDecoder().decode(asset.bytes), asset.finalUrl);
        const known = new Set(q.map(x => x.url));
        for (const url of discovered) if (!known.has(url) && !state.assets[url]) q.push({ url, host: item.host, queuedAt: now(), attempts: 0 });
      }
    } catch (e) {
      item.attempts = (item.attempts || 0) + 1;
      item.lastError = String(e.message || e).slice(0, 240);
      if (item.attempts < 3) q.push(item);
      state.totals.failed++;
      // Asset fetch failures are not automatically service outages. Bloxd rotates
      // hashed chunks and may expose optional/third-party scripts that reject bots.
      // Keep every failure in status/history, but only alert on first-party 5xx.
      const statusMatch = item.lastError.match(/HTTP (\d{3})/i);
      const statusCode = statusMatch ? Number(statusMatch[1]) : 0;
      let assetHost = "";
      try { assetHost = new URL(item.url).hostname.toLowerCase(); } catch {}
      const targetHost = String(item.host || "").toLowerCase();
      const firstParty = assetHost === targetHost || assetHost.endsWith("." + targetHost);
      if (firstParty && statusCode >= 500 && statusCode <= 599) {
        scanProblems.push(item.host + ": first-party asset returned HTTP " + statusCode);
      }
    }
  }
  state.lastScanAt = now();
  state.queueDepth = q.length;
  state.assetCount = Object.keys(state.assets).length;
  state.events = state.events.slice(0, 250);
  await env.STATE.put(STATE_KEY, JSON.stringify(state));
  await env.STATE.put(QUEUE_KEY, JSON.stringify(q));
  state.githubArchive = { dispatched: false, reason: "Advanced monitor handles build dispatches." };
  const problemSignature = scanProblems.length ? [...new Set(scanProblems)].sort().join("\\n").slice(0, 3000) : "";
  const previousProblemSignature = state.lastScanProblemSignature || "";
  if (problemSignature && problemSignature !== previousProblemSignature) {
    try {
      await discord(env, "Bloxd scan problem", [problemSignature, "Time: " + now()], 15158332);
      state.lastScanProblemSignature = problemSignature;
    } catch (e) {
      state.lastDiscordError = String(e.message || e).slice(0, 300);
    }
  } else if (!problemSignature && previousProblemSignature) {
    try {
      await discord(env, "Bloxd scan recovered", ["The previously reported scan errors have cleared.", "Time: " + now()], 5763719);
      state.lastScanProblemSignature = "";
    } catch (e) {
      state.lastDiscordError = String(e.message || e).slice(0, 300);
    }
  }
  const retention = await read(env.STATE, "enterprise:v1:retention", { eventDays: 90, archiveDays: 180 });
  const eventCutoff = Date.now() - Math.max(7, Math.min(365, Number(retention.eventDays) || 90)) * 86400000;
  const archiveCutoff = Date.now() - Math.max(7, Math.min(730, Number(retention.archiveDays) || 180)) * 86400000;
  const activeArchiveKeys = new Set(Object.values(state.assets || {}).map(x => x.archiveKey).filter(Boolean));
  const retainedEvents = [];
  for (const event of (state.events || [])) {
    const at = Date.parse(event.at || "");
    if (Number.isFinite(at) && at < archiveCutoff) {
      for (const key of [event.archiveKey, event.previousArchiveKey]) if (key && !activeArchiveKeys.has(key)) await env.STATE.delete(key);
    }
    if (!Number.isFinite(at) || at >= eventCutoff) retainedEvents.push(event);
  }
  state.events = retainedEvents.slice(0, 5000);
  await env.STATE.put(STATE_KEY, JSON.stringify(state));
  // Normal scans are silent; only a changed problem signature or recovery is announced.
  return { checked: results, processed: batch.length, changes: changed.length, queueDepth: q.length, state };
}

function characterDelta(before, after) {
  const n = before.length, m = after.length;
  if (n * m > 250000) {
    let prefix = 0;
    while (prefix < n && prefix < m && before[prefix] === after[prefix]) prefix++;
    let suffix = 0;
    while (suffix < n - prefix && suffix < m - prefix && before[n - 1 - suffix] === after[m - 1 - suffix]) suffix++;
    return { removed: n - prefix - suffix, added: m - prefix - suffix };
  }
  let previous = new Uint32Array(m + 1);
  for (let i = 1; i <= n; i++) {
    const current = new Uint32Array(m + 1);
    for (let j = 1; j <= m; j++) current[j] = before[i - 1] === after[j - 1] ? previous[j - 1] + 1 : Math.max(previous[j], current[j - 1]);
    previous = current;
  }
  const common = previous[m];
  return { removed: n - common, added: m - common };
}
function buildLineDiff(beforeText, afterText) {
  const a = beforeText.split("\n"), b = afterText.split("\n");
  const n = a.length, m = b.length, out = [];
  if (n * m > 1800000) {
    let p = 0;
    while (p < n && p < m && a[p] === b[p]) { out.push({ type: "context", oldLine: p + 1, newLine: p + 1, text: a[p] }); p++; }
    let s = 0;
    while (s < n - p && s < m - p && a[n - 1 - s] === b[m - 1 - s]) s++;
    for (let i = p; i < n - s; i++) out.push({ type: "remove", oldLine: i + 1, text: a[i] });
    for (let j = p; j < m - s; j++) out.push({ type: "add", newLine: j + 1, text: b[j] });
    for (let k = s; k > 0; k--) out.push({ type: "context", oldLine: n - k + 1, newLine: m - k + 1, text: a[n - k] });
  } else {
    const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    let i = 0, j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && a[i] === b[j]) { out.push({ type: "context", oldLine: i + 1, newLine: j + 1, text: a[i] }); i++; j++; }
      else if (j < m && (i === n || dp[i][j + 1] > dp[i + 1][j])) { out.push({ type: "add", newLine: j + 1, text: b[j] }); j++; }
      else { out.push({ type: "remove", oldLine: i + 1, text: a[i] }); i++; }
    }
  }
  const paired = [];
  for (let i = 0; i < out.length;) {
    if (out[i].type === "remove") {
      const removed = []; while (i < out.length && out[i].type === "remove") removed.push(out[i++]);
      const added = []; while (i < out.length && out[i].type === "add") added.push(out[i++]);
      const count = Math.min(removed.length, added.length);
      for (let k = 0; k < count; k++) { const d = characterDelta(removed[k].text, added[k].text); paired.push({ type: "change", oldLine: removed[k].oldLine, newLine: added[k].newLine, before: removed[k].text, after: added[k].text, removedChars: d.removed, addedChars: d.added }); }
      for (let k = count; k < removed.length; k++) paired.push(removed[k]);
      for (let k = count; k < added.length; k++) paired.push(added[k]);
    } else paired.push(out[i++]);
  }
  return paired;
}
async function githubJson(env, path) {
  const headers = { "accept": "application/vnd.github+json", "user-agent": "Bloxd-Build-Fetcher/1.0" };
  if (env.GITHUB_TOKEN) headers.authorization = "Bearer " + env.GITHUB_TOKEN;
  const response = await fetch("https://api.github.com" + path, { headers, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error("GitHub API HTTP " + response.status);
  return response.json();
}
function validArchivePath(path) {
  return typeof path === "string" && path.length > 0 && !path.startsWith("/") && !path.split("/").includes("..") &&
    (path.startsWith("bundles/") || path.startsWith("wasm/") || path.startsWith("changes/") || path.startsWith("diffs/") || ["CHANGES.md", "HISTORY.md", "README.md"].includes(path));
}
async function rawArchiveFile(path, ref = "main") {
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  const response = await fetch("https://raw.githubusercontent.com/lowpowermode03-dev/Bloxd-Build-Fetcher/" + encodeURIComponent(ref) + "/" + encoded, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error("Archived file HTTP " + response.status);
  return response;
}
async function claimBuildCycle(env) {
  if (await env.STATE.get(BUILD_LOCK_KEY)) return false;
  const last = Number(await env.STATE.get(BUILD_CYCLE_KEY) || 0);
  if (last && Date.now() - last < 30 * 60 * 1000) return false;
  await env.STATE.put(BUILD_LOCK_KEY, String(Date.now()), { expirationTtl: 3600 });
  return true;
}
async function releaseBuildCycle(env, success) {
  if (success) await env.STATE.put(BUILD_CYCLE_KEY, String(Date.now()));
  await env.STATE.delete(BUILD_LOCK_KEY);
}
async function handle(request, env) {
  const url = new URL(request.url);
  const enterpriseResponse = await handleEnterprise(request, env);
  if (enterpriseResponse) return enterpriseResponse;
  if (url.pathname === "/health") return json({ ok: true, service: "Bloxd Build Fetcher", time: now() });
  const stateForAnalytics = () => read(env.STATE, STATE_KEY, { environments: {}, assets: {}, totals: {}, events: [] });
  if (url.pathname === "/api/metrics/overview" || url.pathname === "/api/metrics/timeline" || url.pathname === "/api/assets/types" || url.pathname === "/api/assets/largest" || url.pathname === "/api/assets/duplicates" || url.pathname === "/api/events/summary" || url.pathname === "/api/events/by-host" || url.pathname === "/api/events/by-day" || url.pathname === "/api/environments" || url.pathname === "/api/environments/compare" || url.pathname === "/api/archive/manifest" || url.pathname === "/api/archive/verify" || url.pathname === "/api/search" || url.pathname === "/api/monitor/queue" || url.pathname === "/api/exports/assets.csv" || url.pathname === "/api/exports/events.csv" || url.pathname === "/api/exports/manifest.json" || url.pathname === "/api/health-check" || url.pathname === "/api/assets/search" || url.pathname === "/api/metrics/changes") {
    const state = await stateForAnalytics();
    const assets = Object.entries(state.assets || {}).map(([assetUrl, meta]) => ({ url: assetUrl, ...meta }));
    const events = Array.isArray(state.events) ? state.events : [];
    const hostOf = value => { try { return new URL(value).hostname; } catch { return "unknown"; } };
    const csv = rows => { const cols = [...new Set(rows.flatMap(x => Object.keys(x)))]; const cell = v => '"' + String(v ?? "").replace(/"/g, '""') + '"'; return [cols.map(cell).join(","), ...rows.map(x => cols.map(k => cell(x[k])).join(","))].join("\\n"); };
    const group = (rows, keyFn) => { const out = {}; for (const row of rows) { const key = keyFn(row); out[key] = (out[key] || 0) + 1; } return out; };
    const path = url.pathname;
    if (path === "/api/metrics/overview") return json({ generatedAt: now(), assetCount: assets.length, eventCount: events.length, queueDepth: Number(state.queueDepth || 0), totals: state.totals || {}, environments: Object.keys(state.environments || {}).length, archivedAssets: assets.filter(x => x.archiveKey).length, bytesTracked: assets.reduce((n, x) => n + Number(x.bytes || 0), 0) });
    if (path === "/api/metrics/timeline") { const days = Math.max(1, Math.min(90, Number(url.searchParams.get("days") || 30))); const cutoff = Date.now() - days * 86400000; const rows = events.filter(x => Date.parse(x.at) >= cutoff); const byDay = {}; for (const e of rows) { const d = String(e.at).slice(0, 10); byDay[d] ||= { date: d, new: 0, changed: 0 }; byDay[d][e.kind === "new" ? "new" : "changed"]++; } return json({ days, points: Object.values(byDay).sort((a,b) => a.date.localeCompare(b.date)) }); }
    if (path === "/api/assets/types") return json({ types: group(assets, x => String(x.type || "unknown").split(";")[0].trim()), total: assets.length });
    if (path === "/api/assets/largest") return json({ assets: [...assets].sort((a,b) => Number(b.bytes || 0) - Number(a.bytes || 0)).slice(0, Math.max(1, Math.min(200, Number(url.searchParams.get("limit") || 50)))) });
    if (path === "/api/assets/duplicates") { const byHash = {}; for (const a of assets) if (a.hash) (byHash[a.hash] ||= []).push({ url: a.url, bytes: a.bytes, type: a.type }); return json({ groups: Object.entries(byHash).filter(([,v]) => v.length > 1).map(([hash,files]) => ({ hash, count: files.length, files, reclaimableBytes: Math.max(0, files.reduce((n,x)=>n+Number(x.bytes||0),0)-Number(files[0]?.bytes||0)) })) }); }
    if (path === "/api/events/summary") return json({ total: events.length, byKind: group(events, x => x.kind || "unknown"), byHost: group(events, x => x.host || "unknown"), latest: events.slice(0, 10) });
    if (path === "/api/events/by-host") return json({ hosts: Object.entries(events.reduce((o,e)=>{const h=e.host||"unknown";(o[h] ||= []).push(e);return o;},{})).map(([host,items])=>({host,count:items.length,events:items})) });
    if (path === "/api/events/by-day") return json({ days: Object.values(events.reduce((o,e)=>{const d=String(e.at||"").slice(0,10);if(d)(o[d] ||= {date:d,count:0}).count++;return o;},{})).sort((a,b)=>a.date.localeCompare(b.date)) });
    if (path === "/api/environments") return json({ environments: Object.entries(state.environments || {}).map(([host,value])=>({host,...value})) });
    if (path === "/api/environments/compare") { const hosts = Object.keys(state.environments || {}); return json({ environments: hosts.map(host=>({host,build:state.environments[host]?.build||null,status:state.environments[host]?.status||"unknown",assetCount:assets.filter(a=>hostOf(a.url)===host).length,checkedAt:state.environments[host]?.checkedAt||null})), comparable: hosts.length > 1 }); }
    if (path === "/api/archive/manifest" || path === "/api/exports/manifest.json") return json({ generatedAt: now(), repository: "lowpowermode03-dev/Bloxd-Build-Fetcher", assets: assets.map(x=>({url:x.url,hash:x.hash,bytes:x.bytes,type:x.type,checkedAt:x.checkedAt,archived:Boolean(x.archiveKey)})), events: events.length });
    if (path === "/api/archive/verify") { const checked = assets.filter(x=>x.hash); return json({ checked: checked.length, missingHash: assets.length-checked.length, archived: checked.filter(x=>x.archiveKey).length, missingArchive: checked.filter(x=>!x.archiveKey).length, note: "Verifies recorded metadata presence; it does not re-download every archived object." }); }
    if (path === "/api/search" || path === "/api/assets/search") { const q = (url.searchParams.get("q") || "").toLowerCase().slice(0, 300); if (!q) return json({ query: q, assets: [], events: [] }); return json({ query: q, assets: assets.filter(x=>x.url.toLowerCase().includes(q)||String(x.hash||"").includes(q)).slice(0,100), events: events.filter(x=>JSON.stringify(x).toLowerCase().includes(q)).slice(0,100) }); }
    if (path === "/api/monitor/queue") { const queue = await read(env.STATE, QUEUE_KEY, []); return json({ depth: queue.length, items: queue.slice(0,250) }); }
    if (path === "/api/exports/assets.csv") return new Response(csv(assets.map(x=>({url:x.url,hash:x.hash,bytes:x.bytes,type:x.type,checkedAt:x.checkedAt,archived:Boolean(x.archiveKey)}))), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": "attachment; filename=assets.csv", "access-control-allow-origin": "*" } });
    if (path === "/api/exports/events.csv") return new Response(csv(events), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": "attachment; filename=events.csv", "access-control-allow-origin": "*" } });
    if (path === "/api/health-check") return json({ ok: true, checkedAt: now(), worker: "responding", lastScanAt: state.lastScanAt || null, environmentStatuses: Object.fromEntries(Object.entries(state.environments || {}).map(([h,v])=>[h,v.status||"unknown"])) });
    if (path === "/api/metrics/changes") return json({ changes: events.map(e=>({at:e.at,host:e.host,kind:e.kind,url:e.url,bytes:e.bytes,hash:e.hash,previousHash:e.previousHash})) });
  }
  if (url.pathname === "/api/status") {
    const state = await read(env.STATE, STATE_KEY, { environments: {}, assets: {}, events: [], totals: {} });
    return json({ service: "Bloxd Build Fetcher", ...state, assets: undefined });
  }
  if (url.pathname === "/api/archive/tree") {
    try {
      const cached = await env.STATE.get("fetcher:v1:archive-tree");
      if (cached) return json(JSON.parse(cached));
      const tree = await githubJson(env, "/repos/lowpowermode03-dev/Bloxd-Build-Fetcher/git/trees/main?recursive=1");
      const files = (tree.tree || []).filter(x => x.type === "blob" && validArchivePath(x.path)).map(x => ({ path: x.path, sha: x.sha, size: x.size || 0 }));
      const data = { truncated: Boolean(tree.truncated), total: files.length, files };
      await env.STATE.put("fetcher:v1:archive-tree", JSON.stringify(data), { expirationTtl: 300 });
      return json(data);
    } catch (e) { return json({ error: String(e.message || e) }, 502); }
  }
  if (url.pathname === "/api/archive/file") {
    const path = url.searchParams.get("path") || "";
    if (!validArchivePath(path)) return json({ error: "Invalid archive path" }, 400);
    try { const response = await rawArchiveFile(path); return new Response(response.body, { headers: { "content-type": response.headers.get("content-type") || "text/plain; charset=utf-8", "cache-control": "public, max-age=60", "access-control-allow-origin": "*" } }); }
    catch (e) { return json({ error: String(e.message || e) }, 404); }
  }
  if (url.pathname === "/api/archive/commits") {
    const path = url.searchParams.get("path") || "";
    if (path && !validArchivePath(path)) return json({ error: "Invalid archive path" }, 400);
    try {
      const cacheKey = "fetcher:v1:commits:" + path;
      const cached = await env.STATE.get(cacheKey);
      if (cached) return json(JSON.parse(cached));
      const query = "/repos/lowpowermode03-dev/Bloxd-Build-Fetcher/commits?per_page=30" + (path ? "&path=" + encodeURIComponent(path) : "");
      const commits = await githubJson(env, query);
      const data = { commits: (Array.isArray(commits) ? commits : []).map(x => ({ sha: x.sha, message: x.commit?.message || "", date: x.commit?.author?.date || x.commit?.committer?.date || null, author: x.commit?.author?.name || x.author?.login || "unknown", url: x.html_url })) };
      await env.STATE.put(cacheKey, JSON.stringify(data), { expirationTtl: 300 });
      return json(data);
    } catch (e) { return json({ error: String(e.message || e) }, 502); }
  }
  if (url.pathname === "/api/archive/diff") {
    const sha = url.searchParams.get("sha") || "", path = url.searchParams.get("path") || "";
    if (!/^[a-f0-9]{7,40}$/i.test(sha) || !validArchivePath(path)) return json({ error: "A valid commit sha and archive path are required" }, 400);
    try {
      const commit = await githubJson(env, "/repos/lowpowermode03-dev/Bloxd-Build-Fetcher/commits/" + sha);
      const file = (commit.files || []).find(x => x.filename === path);
      const parent = commit.parents?.[0]?.sha;
      const [beforeResponse, afterResponse] = await Promise.all([
        parent && file?.status !== "added" ? rawArchiveFile(path, parent).catch(() => null) : Promise.resolve(null),
        file?.status !== "removed" ? rawArchiveFile(path, sha).catch(() => null) : Promise.resolve(null)
      ]);
      const before = beforeResponse ? await beforeResponse.text() : "";
      const after = afterResponse ? await afterResponse.text() : "";
      if (!file && before === after) return json({ error: "This commit did not change the selected file" }, 404);
      const status = file?.status || (!before ? "added" : !after ? "removed" : "modified");
      return json({ sha, parent, path, status, additions: file?.additions, deletions: file?.deletions, lines: buildLineDiff(before, after) });
    } catch (e) { return json({ error: String(e.message || e) }, 502); }
  }
  if (url.pathname === "/api/advanced-stats") {
    try { return json(await getAdvancedStats({ ...env, NOTIFICATION_STATE: env.STATE })); }
    catch (e) { return json({ error: String(e.message || e) }, 500); }
  }
  if (url.pathname === "/api/events") {
    const state = await read(env.STATE, STATE_KEY, { events: [] });
    return json({ events: state.events || [] });
  }
  if (url.pathname === "/api/assets") {
    const state = await read(env.STATE, STATE_KEY, { assets: {} });
    const q = (url.searchParams.get("q") || "").toLowerCase();
    const host = url.searchParams.get("host") || "";
    const assets = Object.entries(state.assets || {}).map(([assetUrl, meta]) => ({
      url: assetUrl, hash: meta.hash, bytes: meta.bytes, type: meta.type,
      checkedAt: meta.checkedAt, finalUrl: meta.finalUrl, archived: Boolean(meta.archiveKey)
    })).filter(x => (!q || x.url.toLowerCase().includes(q)) && (!host || new URL(x.url).hostname === host))
      .sort((a, b) => String(b.checkedAt).localeCompare(String(a.checkedAt)));
    return json({ total: assets.length, assets });
  }
  if (url.pathname === "/api/diff") {
    const assetUrl = url.searchParams.get("url");
    const eventAt = url.searchParams.get("eventAt");
    if (!assetUrl || !eventAt) return json({ error: "url and eventAt are required" }, 400);
    const state = await read(env.STATE, STATE_KEY, { assets: {}, events: [] });
    const event = (state.events || []).find(x => x.url === assetUrl && x.at === eventAt);
    if (!event || !event.previousArchiveKey || !event.archiveKey) return json({ error: "This event does not have both archived versions. New events will include full diffs." }, 404);
    const [before64, after64] = await Promise.all([env.STATE.get(event.previousArchiveKey), env.STATE.get(event.archiveKey)]);
    if (!before64 || !after64) return json({ error: "One of the archived versions is unavailable." }, 404);
    const before = new TextDecoder().decode(Uint8Array.from(atob(before64), c => c.charCodeAt(0)));
    const after = new TextDecoder().decode(Uint8Array.from(atob(after64), c => c.charCodeAt(0)));
    return json({ url: assetUrl, event, beforeBytes: before.length, afterBytes: after.length, lines: buildLineDiff(before, after) });
  }
  if (url.pathname === "/api/asset") {
    const assetUrl = url.searchParams.get("url");
    if (!assetUrl) return json({ error: "Missing url query parameter" }, 400);
    const state = await read(env.STATE, STATE_KEY, { assets: {} });
    const meta = state.assets?.[assetUrl];
    if (!meta?.archiveKey) return json({ error: "Archived asset not found" }, 404);
    const encoded = await env.STATE.get(meta.archiveKey);
    if (!encoded) return json({ error: "Archived bytes are missing from KV" }, 404);
    const binary = atob(encoded);
    const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
    return new Response(bytes, { headers: {
      "content-type": meta.type || "application/octet-stream",
      "content-length": String(bytes.byteLength),
      "cache-control": "public, max-age=60",
      "access-control-allow-origin": "*",
      "x-content-sha256": meta.hash || ""
    }});
  }
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: {
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET, OPTIONS",
    "access-control-allow-headers": "content-type",
    "access-control-max-age": "86400"
  }});

  return json({ error: "Not found" }, 404);
}

export default {
  async fetch(request, env) { try { return await handle(request, env); } catch (e) { return json({ error: String(e.message || e) }, 500); } },
  async scheduled(controller, env, ctx) {
    ctx.waitUntil((async () => {
      const buildCycle = await claimBuildCycle(env);
      const monitorEnv = { ...env, NOTIFICATION_STATE: env.STATE };
      try {
        await runAdvancedChecks(monitorEnv, buildCycle);
        let scanResult = null;
        if (buildCycle) scanResult = await scan(env, "scheduled");
        if (buildCycle) await releaseBuildCycle(env, Boolean(scanResult?.checked?.some(x => x.ok)));
      } catch (error) {
        if (buildCycle) await releaseBuildCycle(env, false);
        throw error;
      }
    })().catch(async error => {
      console.error("Scheduled monitor failed:", String(error?.message || error));
      try { await discord(env, "Bloxd monitor error", [String(error?.message || error).slice(0, 1000)], 15158332); } catch {}
    }));
  }
};

