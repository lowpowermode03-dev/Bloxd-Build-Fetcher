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

async function scan(env) {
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
  if (changed.length) {
    const sample = changed.slice(0, 12).map(x => (x.kind === "new" ? "NEW " : "CHANGED ") + x.host + " — " + x.url + "\nSHA-256: " + x.hash.slice(0, 24) + "…");
    try { await discord(env, "Bloxd assets detected: " + changed.length, sample, changed.some(x => x.kind === "changed") ? 15105570 : 5763719); }
    catch (e) { state.lastDiscordError = String(e.message || e); await env.STATE.put(STATE_KEY, JSON.stringify(state)); }
  }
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
    if (!env.ADMIN_TOKEN || request.headers.get("authorization") !== "Bearer " + env.ADMIN_TOKEN) return json({ error: "Unauthorized" }, 401);
    return json(await scan(env));
  }
  if (url.pathname === "/" || url.pathname === "/dashboard") return new Response(DASHBOARD, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
  return json({ error: "Not found" }, 404);
}

export default {
  async fetch(request, env) { try { return await handle(request, env); } catch (e) { return json({ error: String(e.message || e) }, 500); } },
  async scheduled(controller, env, ctx) { ctx.waitUntil(scan(env)); }
};

const DASHBOARD = "<!doctype html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"theme-color\" content=\"#10151c\"><title>Bloxd Build Observatory</title><style>\n:root{color-scheme:dark;font:14px system-ui;background:#0c1117;color:#e7edf3;--p:#141d27;--l:#293744;--m:#91a0ae;--a:#a9c9e8;--g:#8bd5a7}*{box-sizing:border-box}body{margin:0}.wrap{max-width:1400px;margin:auto;padding:0 20px}.top{height:70px;border-bottom:1px solid var(--l);display:flex;align-items:center;justify-content:space-between}.brand{font-size:17px;font-weight:700}.muted{color:var(--m)}button,input,select{font:inherit;color:inherit;background:#18232e;border:1px solid var(--l);border-radius:8px;padding:9px 12px}button{cursor:pointer}button:hover{border-color:#66839d}.layout{display:grid;grid-template-columns:190px 1fr;gap:22px;padding:22px 0}.nav{display:block;width:100%;text-align:left;margin:4px 0;background:transparent;border-color:transparent;color:var(--m)}.nav.active{background:#192632;border-color:var(--l);color:white}h1{font-size:24px;margin:0 0 5px}.cards,.envs{display:grid;grid-template-columns:repeat(4,1fr);gap:11px;margin:18px 0}.card,.panel,.event{background:var(--p);border:1px solid var(--l);border-radius:10px;padding:15px}.label{font-size:11px;color:var(--m);text-transform:uppercase;letter-spacing:.08em}.num{font-size:26px;font-weight:700;margin-top:6px}.envs{grid-template-columns:repeat(3,1fr)}.env strong{display:block;margin-bottom:7px}.ok{color:var(--g)}.bad{color:#e6a0a0}.pill{font-size:11px;border:1px solid var(--l);border-radius:20px;padding:3px 8px;color:var(--m)}.section{margin-top:25px}.head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.head h2{font-size:15px;margin:0}.toolbar{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}.search{flex:1;min-width:170px}.tablebox{overflow:auto;border:1px solid var(--l);border-radius:10px}table{width:100%;border-collapse:collapse;min-width:580px}td,th{padding:11px;text-align:left;border-bottom:1px solid var(--l);font-size:12px}th{color:var(--m);background:#18232e}tr[data-i]{cursor:pointer}tr[data-i]:hover{background:#20303e}.mono{font:11px ui-monospace,monospace;overflow-wrap:anywhere}.events{display:grid;gap:8px}.event{overflow-wrap:anywhere}.event small{display:block;color:var(--m);margin-top:5px}.split{display:grid;grid-template-columns:1.2fr .8fr;gap:12px}.detail pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:420px;overflow:auto;background:#0b1016;padding:12px;border-radius:8px;font:12px ui-monospace,monospace}.hidden{display:none!important}.empty{padding:25px;text-align:center;color:var(--m)}.foot{font-size:11px;color:var(--m);padding:25px 0}@media(max-width:800px){.layout{grid-template-columns:1fr}.side{display:flex;overflow:auto;border-bottom:1px solid var(--l);padding-bottom:10px}.nav{white-space:nowrap;width:auto}.cards{grid-template-columns:repeat(2,1fr)}.envs{grid-template-columns:1fr}.split{grid-template-columns:1fr}.wrap{padding:0 12px}.top{height:60px}}@media(max-width:420px){.num{font-size:22px}.card{padding:11px}}\n</style></head><body><div class=\"wrap\"><header class=\"top\"><div class=\"brand\">◈ Bloxd Build Observatory <div class=\"muted\" style=\"font-size:11px;font-weight:400\">Build intelligence and asset archive</div></div><div><span class=\"ok\" id=\"conn\">● Connecting</span> <button id=\"refresh\">Refresh</button></div></header><div class=\"layout\"><aside class=\"side\"><button class=\"nav active\" data-v=\"overview\">▦ Overview</button><button class=\"nav\" data-v=\"assets\">⌘ Asset explorer</button><button class=\"nav\" data-v=\"events\">◷ Change history</button><button class=\"nav\" data-v=\"system\">ⓘ System</button></aside><main>\n<section id=\"v-overview\"><h1>Overview</h1><div class=\"muted\">Live status of monitored Bloxd environments and captured assets.</div><div class=\"cards\"><div class=\"card\"><div class=\"label\">Tracked assets</div><div class=\"num\" id=\"assets\">—</div></div><div class=\"card\"><div class=\"label\">New assets</div><div class=\"num\" id=\"fresh\">—</div></div><div class=\"card\"><div class=\"label\">Changed assets</div><div class=\"num\" id=\"changed\">—</div></div><div class=\"card\"><div class=\"label\">Queue depth</div><div class=\"num\" id=\"queue\">—</div></div></div><div class=\"head\"><h2>Environments</h2><span class=\"pill\" id=\"last\">Waiting for first scan</span></div><div class=\"envs\" id=\"envs\"><div class=\"empty\">Loading…</div></div><div class=\"section\"><div class=\"head\"><h2>Latest changes</h2><button data-goto=\"events\">All events</button></div><div class=\"events\" id=\"recent\"></div></div></section>\n<section id=\"v-assets\" class=\"hidden\"><h1>Asset explorer</h1><div class=\"muted\">Search, inspect, preview and download archived files.</div><div class=\"toolbar\"><input class=\"search\" id=\"q\" placeholder=\"Search filenames or URLs\"><select id=\"host\"><option value=\"\">All environments</option><option>bloxd.io</option><option>preprod.bloxd.io</option><option>staging.bloxd.io</option></select><select id=\"type\"><option value=\"\">All types</option><option>javascript</option><option>css</option><option>json</option><option>wasm</option><option>image</option><option>other</option></select></div><div class=\"split\"><div class=\"tablebox\"><table><thead><tr><th>Asset</th><th>Type</th><th>Size</th><th>Archive</th></tr></thead><tbody id=\"rows\"></tbody></table></div><div class=\"panel detail\" id=\"detail\"><b>Asset details</b><p class=\"muted\">Select a file to inspect it.</p></div></div><div class=\"toolbar\"><button id=\"more\">Load more</button><span class=\"muted\" id=\"shown\"></span></div></section>\n<section id=\"v-events\" class=\"hidden\"><h1>Change history</h1><div class=\"muted\">New and changed assets recorded by the scanner.</div><div class=\"toolbar\"><input id=\"eq\" class=\"search\" placeholder=\"Filter events\"></div><div class=\"events\" id=\"all\"></div></section>\n<section id=\"v-system\" class=\"hidden\"><h1>System status</h1><div class=\"cards\"><div class=\"card\"><div class=\"label\">Runtime</div><div class=\"num\">Worker</div></div><div class=\"card\"><div class=\"label\">Archive</div><div class=\"num\">KV</div></div><div class=\"card\"><div class=\"label\">Scan interval</div><div class=\"num\">15 min</div></div><div class=\"card\"><div class=\"label\">Health</div><div class=\"num ok\" id=\"health\">Checking</div></div></div><div class=\"panel\"><b>Read API</b><p><code>GET /health</code> · <code>GET /api/status</code> · <code>GET /api/assets</code> · <code>GET /api/asset?url=…</code> · <code>GET /api/events</code></p><p class=\"muted\">Manual scans require a private admin token. Never put admin tokens or Discord webhook URLs in browser code.</p></div></section>\n<div class=\"foot\">Only successfully discovered and archived assets appear here. Runtime-only or authenticated resources may not be captured.</div></main></div></div>\n<script>\nconst $=s=>document.querySelector(s),esc=s=>String(s??\"\").replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c])),fmt=n=>{n=+n||0;return n<1024?n+\" B\":n<1048576?(n/1024).toFixed(1)+\" KB\":(n/1048576).toFixed(2)+\" MB\"},dt=x=>x?new Date(x).toLocaleString():\"—\";let assets=[],events=[],limit=80;\nfunction show(v){document.querySelectorAll(\"main section\").forEach(s=>s.classList.toggle(\"hidden\",s.id!==\"v-\"+v));document.querySelectorAll(\".nav\").forEach(b=>b.classList.toggle(\"active\",b.dataset.v===v));if(v===\"assets\")renderAssets();if(v===\"events\")renderEvents()}\ndocument.querySelectorAll(\".nav\").forEach(b=>b.onclick=()=>show(b.dataset.v));document.querySelectorAll(\"[data-goto]\").forEach(b=>b.onclick=()=>show(b.dataset.goto));\nasync function api(p){let r=await fetch(p,{cache:\"no-store\"});if(!r.ok)throw Error(\"HTTP \"+r.status);return r.json()}\nfunction eventCard(x){return '<article class=\"event\"><b class=\"'+(x.kind===\"changed\"?\"bad\":\"ok\")+'\">'+esc((x.kind||\"event\").toUpperCase())+'</b> · '+esc(x.host)+'<div class=\"mono\">'+esc(x.url)+'</div><small>'+esc(dt(x.at))+' · '+fmt(x.bytes)+' · SHA-256 '+esc((x.hash||\"\").slice(0,20))+'…</small></article>'}\nasync function load(){try{let [s,e,h,a]=await Promise.all([api(\"/api/status\"),api(\"/api/events\"),api(\"/health\"),api(\"/api/assets?limit=500\")]);$(\"#conn\").textContent=\"● Worker online\";$(\"#health\").textContent=h.ok?\"Healthy\":\"Error\";$(\"#assets\").textContent=s.assetCount??a.total??0;$(\"#fresh\").textContent=s.totals?.fetched??0;$(\"#changed\").textContent=s.totals?.changed??0;$(\"#queue\").textContent=s.queueDepth??0;$(\"#last\").textContent=s.lastScanAt?\"Last scan \"+dt(s.lastScanAt):\"Waiting for first scan\";$(\"#envs\").innerHTML=Object.entries(s.environments||{}).map(([host,v])=>'<div class=\"panel env\"><strong>'+esc(host)+'</strong><span class=\"pill '+(v.status===\"ok\"?\"ok\":\"bad\")+'\">'+esc(v.status||\"unknown\")+'</span><p class=\"muted\">Build: '+esc(v.build||\"Not detected\")+'</p><p class=\"muted\">Checked: '+esc(dt(v.checkedAt))+'</p>'+(v.error?'<p class=\"bad\">'+esc(v.error)+'</p>':\"\")+'</div>').join(\"\")||'<div class=\"panel empty\">No scan recorded yet.</div>';events=e.events||[];assets=a.assets||[];$(\"#recent\").innerHTML=events.slice(0,5).map(eventCard).join(\"\")||'<div class=\"panel empty\">No changes recorded yet.</div>';renderAssets();renderEvents()}catch(err){$(\"#conn\").textContent=\"● API error\";$(\"#recent\").textContent=\"Unable to load Worker data: \"+err.message}}\nfunction classify(x){let t=(x.type||\"\").toLowerCase(),u=x.url.toLowerCase();if(t.includes(\"javascript\")||/\\.m?js([?#]|$)/.test(u))return\"javascript\";if(t.includes(\"css\")||/\\.css([?#]|$)/.test(u))return\"css\";if(t.includes(\"json\")||/\\.json([?#]|$)/.test(u))return\"json\";if(t.includes(\"wasm\")||/\\.wasm([?#]|$)/.test(u))return\"wasm\";if(t.startsWith(\"image/\")||/\\.(png|jpe?g|webp|avif|gif|svg)([?#]|$)/.test(u))return\"image\";return\"other\"}\nfunction renderAssets(){let q=($(\"#q\")?.value||\"\").toLowerCase(),h=$(\"#host\")?.value||\"\",t=$(\"#type\")?.value||\"\",list=assets.filter(x=>(!q||x.url.toLowerCase().includes(q))&&(!h||new URL(x.url).hostname===h)&&(!t||classify(x)===t));$(\"#rows\").innerHTML=list.slice(0,limit).map(x=>'<tr data-url=\"'+encodeURIComponent(x.url)+'\"><td class=\"mono\">'+esc(x.url.split(\"/\").pop()||x.url)+'</td><td>'+classify(x)+'</td><td>'+fmt(x.bytes)+'</td><td class=\"'+(x.archived?\"ok\":\"bad\")+'\">'+(x.archived?\"Saved\":\"Missing\")+'</td></tr>').join(\"\")||'<tr><td colspan=\"4\" class=\"empty\">No matching assets.</td></tr>';$(\"#shown\").textContent=\"Showing \"+Math.min(list.length,limit)+\" of \"+list.length;$(\"#more\").disabled=list.length<=limit;document.querySelectorAll(\"#rows tr[data-url]\").forEach(r=>r.onclick=()=>select(decodeURIComponent(r.dataset.url)))}\nasync function select(u){let x=assets.find(a=>a.url===u);$(\"#detail\").innerHTML='<b>'+esc(u.split(\"/\").pop())+'</b><p class=\"mono\">'+esc(u)+'</p><p class=\"muted\">'+esc(x.type)+' · '+fmt(x.bytes)+' · '+esc(dt(x.checkedAt))+'</p><p class=\"mono\">SHA-256 '+esc(x.hash)+'</p><div class=\"toolbar\"><button id=\"copy\">Copy URL</button><a href=\"/api/asset?url='+encodeURIComponent(u)+'\" download><button>Download</button></a></div><pre id=\"preview\">Loading preview…</pre>';$(\"#copy\").onclick=()=>navigator.clipboard?.writeText(u);try{let r=await fetch(\"/api/asset?url=\"+encodeURIComponent(u));if(!r.ok)throw Error(\"Archived bytes unavailable\");let text=await r.text();$(\"#preview\").textContent=(/javascript|json|css|text|xml|svg|html/i.test(x.type||\"\")||/\\.(js|mjs|css|json|svg|html|txt)([?#]|$)/i.test(u))?text.slice(0,30000):\"Binary file archived. Use Download to retrieve it.\"}catch(e){$(\"#preview\").textContent=e.message}}\nfunction renderEvents(){let q=($(\"#eq\")?.value||\"\").toLowerCase();$(\"#all\").innerHTML=events.filter(x=>(x.url+\" \"+x.host+\" \"+x.kind).toLowerCase().includes(q)).map(eventCard).join(\"\")||'<div class=\"panel empty\">No matching events.</div>'}\n$(\"#q\").oninput=renderAssets;$(\"#host\").onchange=renderAssets;$(\"#type\").onchange=renderAssets;$(\"#eq\").oninput=renderEvents;$(\"#more\").onclick=()=>{limit+=80;renderAssets()};$(\"#refresh\").onclick=load;load();setInterval(load,60000);\n</script></body></html>";
