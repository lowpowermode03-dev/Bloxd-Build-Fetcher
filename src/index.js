const DEFAULT_TARGETS = ["https://bloxd.io", "https://preprod.bloxd.io", "https://staging.bloxd.io"];
const STATE_KEY = "fetcher:v1:state";
const QUEUE_KEY = "fetcher:v1:queue";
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
  const res = await fetch(env.DISCORD_BUNDLE_WEBHOOK, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ username: "Bloxd Build Fetcher", embeds: [{ title, description: lines.join("\n").slice(0, 3800), color, timestamp: now() }], allowed_mentions: { parse: [] } })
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

async function scan(env, trigger = "scheduled") {
  const state = await read(env.STATE, STATE_KEY, { startedAt: now(), environments: {}, assets: {}, totals: { fetched: 0, changed: 0, failed: 0 }, events: [] });
  const targets = (env.TARGETS || DEFAULT_TARGETS.join(",")).split(",").map(x => x.trim()).filter(Boolean);
  const results = [];
  for (const target of targets) {
    try { results.push({ ok: true, ...(await enqueueTarget(env, target, state)) }); }
    catch (e) {
      const host = (() => { try { return new URL(target).hostname; } catch { return target; } })();
      state.environments[host] = { checkedAt: now(), status: "error", error: String(e.message || e).slice(0, 300) };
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
        const event = { at: now(), host: item.host, url: item.url, hash, previousHash: previous?.hash || null, bytes: asset.bytes.byteLength, archiveKey, kind: previous ? "changed" : "new" };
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
    }
  }
  state.lastScanAt = now();
  state.queueDepth = q.length;
  state.assetCount = Object.keys(state.assets).length;
  state.events = state.events.slice(0, 250);
  await env.STATE.put(STATE_KEY, JSON.stringify(state));
  await env.STATE.put(QUEUE_KEY, JSON.stringify(q));
  const sample = changed.slice(0, 10).map(x => (x.kind === "new" ? "NEW " : "CHANGED ") + x.host + " — " + x.url + "\nSHA-256: " + x.hash.slice(0, 24) + "…");
  const scanLines = [
    "**Trigger:** " + trigger,
    "**Environments checked:** " + results.filter(x => x.ok).length + "/" + results.length,
    "**Assets processed:** " + batch.length,
    "**New/changed files:** " + changed.length,
    "**Queue remaining:** " + q.length,
    "**Tracked assets:** " + Object.keys(state.assets).length,
    "**Failures this run:** " + results.filter(x => !x.ok).length + " homepage errors; " + batch.filter(x => x.lastError).length + " asset errors",
    ...sample
  ];
  try { await discord(env, trigger === "manual" ? "🔎 Bloxd scan completed" : "⏱️ Scheduled Bloxd scan completed", scanLines, changed.length ? 5763719 : 3447003); }
  catch (e) { state.lastDiscordError = String(e.message || e); await env.STATE.put(STATE_KEY, JSON.stringify(state)); }
  return { checked: results, processed: batch.length, changes: changed.length, queueDepth: q.length, state };
}

async function handle(request, env) {
  const url = new URL(request.url);
  if (url.pathname === "/health") return json({ ok: true, service: "Bloxd Build Fetcher", time: now() });
  if (url.pathname === "/api/status") {
    const state = await read(env.STATE, STATE_KEY, { environments: {}, assets: {}, events: [], totals: {} });
    return json({ service: "Bloxd Build Fetcher", ...state, assets: undefined });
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
  if (url.pathname === "/api/scan" && request.method === "POST") {
    const key = "fetcher:v1:manual-scan";
    const last = Number(await env.STATE.get(key) || 0);
    const remaining = 300000 - (Date.now() - last);
    if (remaining > 0) return json({ error: "Please wait before starting another manual scan.", retryAfterSeconds: Math.ceil(remaining / 1000) }, 429);
    await env.STATE.put(key, String(Date.now()), { expirationTtl: 600 });
    try { return json(await scan(env, "manual")); }
    catch (e) { await env.STATE.delete(key); throw e; }
  }
  if (url.pathname === "/" || url.pathname === "/dashboard") return new Response(DASHBOARD, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
  return json({ error: "Not found" }, 404);
}

export default {
  async fetch(request, env) { try { return await handle(request, env); } catch (e) { return json({ error: String(e.message || e) }, 500); } },
  async scheduled(controller, env, ctx) { ctx.waitUntil(scan(env, "scheduled")); }
};

const DASHBOARD = "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"theme-color\" content=\"#101820\"><title>Bloxd Observatory</title><style>\n:root{color-scheme:dark;font:15px system-ui;background:#0d141b;color:#e8eef3;--panel:#17222c;--line:#2a3946;--muted:#9aabb8;--accent:#b9d8f0;--green:#8ed6aa}*{box-sizing:border-box}body{margin:0}button,input{font:inherit;color:inherit;border:1px solid var(--line);background:#1b2935;border-radius:10px;padding:11px 14px}button{cursor:pointer}button:disabled{opacity:.55;cursor:wait}.wrap{max-width:920px;margin:auto;padding:0 15px}.top{height:64px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line)}.brand{font-weight:750;font-size:16px}.sub{font-size:11px;color:var(--muted);font-weight:400}.status{font-size:12px;color:var(--green)}main{padding:20px 0 40px}.hero{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.hero h1{font-size:23px;margin:0 0 4px}.muted{color:var(--muted);font-size:13px}.scan{background:#d7e9f7;color:#13202a;border:0;font-weight:750;min-width:112px}.scan.busy{opacity:.65}.scan-note{font-size:12px;color:var(--muted);margin:10px 0 16px;min-height:17px}.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.card,.panel{background:var(--panel);border:1px solid var(--line);border-radius:13px;padding:14px}.label{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.07em}.value{font-size:25px;font-weight:750;margin-top:5px}.tabs{display:flex;gap:7px;overflow:auto;padding:16px 0 12px;position:sticky;top:0;background:#0d141b;z-index:2}.tab{white-space:nowrap;padding:9px 13px;font-size:13px}.tab.active{background:#d7e9f7;color:#13202a;border-color:#d7e9f7}.section{margin-top:14px}.section h2{font-size:15px;margin:0 0 10px}.envs,.events{display:grid;gap:9px}.env{display:flex;justify-content:space-between;align-items:center;gap:12px}.env b{font-size:14px}.pill{font-size:11px;padding:4px 9px;border-radius:30px;border:1px solid var(--line);color:var(--green)}.pill.bad{color:#f0a5a5}.event{background:var(--panel);border:1px solid var(--line);border-radius:11px;padding:12px;overflow-wrap:anywhere}.event b{font-size:11px}.event .url{font:11px ui-monospace,monospace;margin-top:5px}.event small{display:block;color:var(--muted);margin-top:6px}.search{width:100%;margin:10px 0}.asset{padding:12px 0;border-bottom:1px solid var(--line);overflow-wrap:anywhere}.asset:last-child{border:0}.asset b{font:12px ui-monospace,monospace}.asset small{display:block;color:var(--muted);margin-top:5px}.empty{padding:18px;text-align:center;color:var(--muted)}.hidden{display:none!important}.foot{font-size:11px;color:var(--muted);margin-top:24px;line-height:1.5}@media(min-width:650px){.cards{grid-template-columns:repeat(4,1fr)}.envs{grid-template-columns:repeat(3,1fr)}.env{display:block}.env .pill{display:inline-block;margin-top:8px}}\n
/* Observatory v2 visual system */
:root{font:15px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#080d13;color:#edf3f8;--panel:#101a24;--line:#243442;--muted:#8fa2b2;--accent:#c7e4fa;--green:#8de0b0}
body{background:radial-gradient(ellipse at 50% -180px,#1d3547 0,transparent 62%),#080d13;min-height:100vh}
.wrap{max-width:1120px;padding:0 18px}.top{height:72px;border-color:#263744}.brand{font-size:17px;letter-spacing:-.3px}.sub{letter-spacing:.2px}.status{background:#10271e;border:1px solid #24533b;border-radius:30px;padding:7px 11px}
main{padding:28px 0 60px}.hero{align-items:center;padding:22px 0 18px}.hero h1{font-size:clamp(26px,5vw,36px);letter-spacing:-1.2px}.muted{line-height:1.5}.scan{border-radius:12px;padding:13px 18px;box-shadow:0 5px 20px #0004}.cards{gap:12px}.card,.panel{background:linear-gradient(145deg,#14212c,#0e1720);border-color:#253744;border-radius:15px;padding:17px}.card{min-height:106px}.label{letter-spacing:.09em;font-size:10px}.value{font-size:29px;letter-spacing:-1px}.tabs{padding:20px 0 14px;background:linear-gradient(#080d13 80%,#080d1300);gap:8px}.tab{border-radius:9px;background:#101a24}.tab.active{background:#c7e4fa;color:#0a1720;font-weight:700}.section{margin-top:20px}.section h2,section>h2{font-size:17px;letter-spacing:-.25px}.envs{gap:12px}.env{min-height:108px}.event{background:#101a24;border-color:#253744;border-radius:13px;padding:15px}.event .url,.asset b{line-height:1.5;word-break:break-word}.search{background:#0e1821;border-radius:12px;padding:14px;border-color:#2a3e4e}.asset{padding:16px 2px}.asset a{display:inline-block;margin-top:9px;text-decoration:none;background:#1c3445;border:1px solid #34566e;border-radius:8px;padding:7px 10px}.foot{border-top:1px solid #22323e;padding-top:17px}
@media(min-width:650px){.cards{gap:14px}.envs{grid-template-columns:repeat(3,minmax(0,1fr))}.env{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:9px}.env .sub{margin-top:3px}}
@media(max-width:520px){.wrap{padding:0 13px}.top{height:62px}.hero{align-items:flex-start;flex-direction:column}.scan{width:100%}.cards{gap:8px}.card{padding:13px;min-height:94px}.value{font-size:24px}.tabs{margin:0 -13px;padding-left:13px;padding-right:13px}.tab{padding:9px 11px}.env{align-items:flex-start}.event{padding:12px}}
</style></head><body><div class=\"wrap\"><header class=\"top\"><div class=\"brand\">◈ Bloxd Observatory<div class=\"sub\">BUILD INTELLIGENCE · ARCHIVE</div></div><div class=\"status\" id=\"conn\">● Connecting</div></header><main><div class=\"hero\"><div><h1>Overview</h1><div class=\"muted\">Live build intelligence · asset history · change detection.</div></div><button class=\"scan\" id=\"scan\">Scan now</button></div><div class=\"scan-note\" id=\"note\">Every scan is reported to the configured Discord webhook. Manual scans: 5-minute cooldown.</div><div class=\"cards\"><div class=\"card\"><div class=\"label\">Tracked assets</div><div class=\"value\" id=\"assets\">—</div></div><div class=\"card\"><div class=\"label\">New files</div><div class=\"value\" id=\"fresh\">—</div></div><div class=\"card\"><div class=\"label\">Changed files</div><div class=\"value\" id=\"changed\">—</div></div><div class=\"card\"><div class=\"label\">Queue</div><div class=\"value\" id=\"queue\">—</div></div></div><nav class=\"tabs\"><button class=\"tab active\" data-tab=\"overview\">Overview</button><button class=\"tab\" data-tab=\"assets\">Assets</button><button class=\"tab\" data-tab=\"events\">History</button><button class=\"tab\" data-tab=\"system\">System</button></nav><section id=\"overview\"><div class=\"section\"><h2>Environments</h2><div class=\"envs\" id=\"envs\"><div class=\"panel empty\">Loading…</div></div></div><div class=\"section\"><h2>Latest changes</h2><div class=\"events\" id=\"recent\"></div></div></section><section id=\"assets\" class=\"hidden\"><h2>Archived assets</h2><input class=\"search\" id=\"q\" placeholder=\"Filter by filename or URL\"><div id=\"assetlist\"></div></section><section id=\"events\" class=\"hidden\"><h2>Change history</h2><input class=\"search\" id=\"eq\" placeholder=\"Filter changes\"><div class=\"events\" id=\"all\"></div></section><section id=\"system\" class=\"hidden\"><div class=\"panel\"><h2>Worker status</h2><p id=\"health\" class=\"muted\">Checking…</p><p class=\"muted\">Automatic schedule: every 15 minutes. Manual scans: public, rate-limited.</p><p class=\"muted\">Manual scan: one request every 5 minutes. The scanner only checks the configured Bloxd environments.</p><p class=\"muted\">API: /health · /api/status · /api/assets · /api/events</p></div></section><div class=\"foot\">Only discovered and successfully archived assets appear here. Runtime-only or authenticated resources may not be captured.</div></main></div><script>\nconst $=s=>document.querySelector(s),esc=s=>String(s??\"\").replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c])),fmt=n=>{n=+n||0;return n<1024?n+\" B\":n<1048576?(n/1024).toFixed(1)+\" KB\":(n/1048576).toFixed(2)+\" MB\"},dt=x=>x?new Date(x).toLocaleString():\"—\";let assets=[],events=[];\ndocument.querySelectorAll(\"[data-tab]\").forEach(b=>b.onclick=()=>{document.querySelectorAll(\"[data-tab]\").forEach(x=>x.classList.toggle(\"active\",x===b));[\"overview\",\"assets\",\"events\",\"system\"].forEach(v=>$(\"#\"+v).classList.toggle(\"hidden\",v!==b.dataset.tab))});\nasync function api(p,o){let r=await fetch(p,{cache:\"no-store\",...o});let d=await r.json();if(!r.ok)throw Object.assign(Error(d.error||\"HTTP \"+r.status),{data:d});return d}\nfunction eventCard(x){return '<article class=\"event\"><b class=\"'+(x.kind===\"changed\"?\"\":\"status\")+'\">'+esc((x.kind||\"event\").toUpperCase())+'</b> · '+esc(x.host)+'<div class=\"url\">'+esc(x.url)+'</div><small>'+esc(dt(x.at))+' · '+fmt(x.bytes)+'</small></article>'}\nasync function load(){try{let [s,e,h,a]=await Promise.all([api(\"/api/status\"),api(\"/api/events\"),api(\"/health\"),api(\"/api/assets\")]);$(\"#conn\").textContent=\"● Worker online\";$(\"#health\").textContent=h.ok?\"Healthy · \"+dt(h.time):\"Health check failed\";$(\"#assets\").textContent=s.assetCount??a.total??0;$(\"#fresh\").textContent=s.totals?.fetched??0;$(\"#changed\").textContent=s.totals?.changed??0;$(\"#queue\").textContent=s.queueDepth??0;$(\"#envs\").innerHTML=Object.entries(s.environments||{}).map(([host,v])=>'<div class=\"panel env\"><b>'+esc(host)+'</b><span class=\"pill '+(v.status===\"ok\"?\"\":\"bad\")+'\">'+esc(v.status||\"unknown\")+'</span><div class=\"sub\">Build: '+esc(v.build||\"Not detected\")+' · '+esc(dt(v.checkedAt))+'</div></div>').join(\"\")||'<div class=\"panel empty\">Waiting for first scan.</div>';events=e.events||[];assets=a.assets||[];$(\"#recent\").innerHTML=events.slice(0,4).map(eventCard).join(\"\")||'<div class=\"panel empty\">No changes recorded yet.</div>';renderAssets();renderEvents()}catch(err){$(\"#conn\").textContent=\"● API error\";$(\"#note\").textContent=\"Could not load data: \"+err.message}}\nfunction renderAssets(){let q=($(\"#q\").value||\"\").toLowerCase(),list=assets.filter(x=>x.url.toLowerCase().includes(q));$(\"#assetlist\").innerHTML=list.slice(0,100).map(x=>'<div class=\"asset\"><b>'+esc(x.url.split(\"/\").pop()||x.url)+'</b><small>'+esc(new URL(x.url).hostname)+' · '+fmt(x.bytes)+' · '+(x.archived?\"Archived\":\"Not archived\")+'</small><small>'+esc(x.hash.slice(0,24))+'…</small><a href=\"/api/asset?url='+encodeURIComponent(x.url)+'\" download style=\"color:#b9d8f0;font-size:12px\">Download</a></div>').join(\"\")||'<div class=\"empty\">No matching assets.</div>'}\nfunction renderEvents(){let q=($(\"#eq\").value||\"\").toLowerCase();$(\"#all\").innerHTML=events.filter(x=>(x.url+\" \"+x.host+\" \"+x.kind).toLowerCase().includes(q)).map(eventCard).join(\"\")||'<div class=\"empty\">No matching events.</div>'}\n$(\"#q\").oninput=renderAssets;$(\"#eq\").oninput=renderEvents;\n$(\"#scan\").onclick=async()=>{let b=$(\"#scan\");b.disabled=true;b.classList.add(\"busy\");b.textContent=\"Scanning…\";$(\"#note\").textContent=\"Checking the configured Bloxd environments and processing the asset queue…\";try{let r=await api(\"/api/scan\",{method:\"POST\"});$(\"#note\").textContent=\"Scan complete · \"+r.processed+\" assets processed · \"+r.changes+\" changes · \"+r.queueDepth+\" queued.\";await load()}catch(e){$(\"#note\").textContent=e.data?.retryAfterSeconds?\"Try again in \"+e.data.retryAfterSeconds+\" seconds.\":e.message}finally{b.disabled=false;b.classList.remove(\"busy\");b.textContent=\"Scan now\"}};\nload();setInterval(load,60000);\n</script></body></html>";
