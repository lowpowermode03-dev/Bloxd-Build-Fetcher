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

const DASHBOARD = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bloxd Build Fetcher</title><style>
:root{color-scheme:dark;font:15px system-ui;background:#101419;color:#e9eef3}*{box-sizing:border-box}body{margin:0}header{padding:26px max(20px,calc((100vw - 1080px)/2));border-bottom:1px solid #29323b;background:#151c23}h1{font-size:24px;margin:0 0 6px}p{color:#9eabb7;margin:0}.wrap{max-width:1080px;margin:auto;padding:22px 18px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}.card{background:#171f27;border:1px solid #2a3540;border-radius:10px;padding:16px}.k{color:#95a4b2;font-size:12px;text-transform:uppercase;letter-spacing:.08em}.v{font-size:25px;font-weight:650;margin-top:7px}.row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:24px 0 12px}button{background:#dce7ef;color:#101419;border:0;border-radius:7px;padding:10px 14px;font-weight:650}button:disabled{opacity:.5}table{width:100%;border-collapse:collapse;background:#171f27;border:1px solid #2a3540;border-radius:10px;overflow:hidden}td,th{text-align:left;padding:12px;border-bottom:1px solid #2a3540;font-size:13px}th{color:#95a4b2;font-weight:500}.muted{color:#95a4b2}.pill{color:#9de3b1}.events{display:grid;gap:9px}.event{padding:13px;background:#171f27;border:1px solid #2a3540;border-radius:8px;overflow-wrap:anywhere}.event small{display:block;color:#95a4b2;margin-top:5px}a{color:#a9c9e8}@media(max-width:600px){header{padding:20px}.row{align-items:flex-start;flex-direction:column}td,th{padding:9px}}
</style></head><body><header><h1>Bloxd Build Fetcher</h1><p>Build and asset change tracking · Cloudflare Workers</p></header><main class="wrap"><section class="grid"><div class="card"><div class="k">Tracked assets</div><div class="v" id="assets">—</div></div><div class="card"><div class="k">New assets</div><div class="v" id="fetched">—</div></div><div class="card"><div class="k">Changed assets</div><div class="v" id="changed">—</div></div><div class="card"><div class="k">Queue depth</div><div class="v" id="queue">—</div></div></section><div class="row"><h2>Environments</h2><span class="muted" id="updated">Loading…</span></div><table><thead><tr><th>Host</th><th>Status</th><th>Build entry</th><th>Last check</th></tr></thead><tbody id="hosts"></tbody></table><div class="row"><h2>Recent asset changes</h2><button id="refresh">Refresh</button></div><section class="events" id="events"></section><p class="muted" style="margin-top:20px">This monitor discovers statically referenced assets. Runtime-generated or authenticated requests may not be discoverable from source files.</p></main><script>
async function load(){try{const [s,e]=await Promise.all([fetch('/api/status').then(r=>r.json()),fetch('/api/events').then(r=>r.json())]);document.querySelector('#assets').textContent=s.assetCount??0;document.querySelector('#fetched').textContent=s.totals?.fetched??0;document.querySelector('#changed').textContent=s.totals?.changed??0;document.querySelector('#queue').textContent=s.queueDepth??0;document.querySelector('#updated').textContent=s.lastScanAt?'Updated '+new Date(s.lastScanAt).toLocaleString():'Waiting for first scan';document.querySelector('#hosts').innerHTML=Object.entries(s.environments||{}).map(([h,v])=>'<tr><td>'+h+'</td><td class="'+(v.status==='ok'?'pill':'muted')+'">'+v.status+'</td><td>'+((v.build||'—').replaceAll('<','&lt;'))+'</td><td>'+new Date(v.checkedAt).toLocaleString()+'</td></tr>').join('');document.querySelector('#events').innerHTML=(e.events||[]).slice(0,40).map(x=>'<article class="event"><b>'+x.kind.toUpperCase()+' · '+x.host+'</b><div>'+x.url.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</div><small>'+new Date(x.at).toLocaleString()+' · '+x.bytes+' bytes · SHA-256 '+x.hash.slice(0,20)+'…</small></article>').join('')||'<p class="muted">No asset changes recorded yet.</p>'}catch(e){document.querySelector('#updated').textContent='Unable to load status: '+e.message}}document.querySelector('#refresh').onclick=load;load();setInterval(load,30000);
</script></body></html>`;
