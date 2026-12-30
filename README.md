# Bloxd Build Monitor

Latest Bloxd build per environment, detected by the external Cloudflare Worker in `cloudflare/` (one poll per minute). GitHub Actions is dispatched only when a bundle changes; its built-in schedule is a six-hour fallback.
Every bundle is beautified and archived under stable logical paths: main.js, main.css, chunks/js/<chunk-id-or-name>.js, and matching CSS paths. Original CDN file names, URLs, and hashes are retained in .monitor-state.json.
This keeps each Webpack chunk on the same Git path across builds, so GitHub shows a normal file modification instead of delete/add. Every build update is a new commit; previous build snapshots remain accessible in Git history and are never squashed or force-pushed.
`CHANGES.md` summarizes the latest update and links to fixed diff reports (`changes/added.md`, `changes/removed.md`, `changes/changed.md` + `changes/changed/part-NNN.md`) and the cumulative build log (`HISTORY.md`).
Each report is updated in place on every build and links directly to immutable GitHub file diffs, hunk anchors, and before/after source lines; JavaScript comparison masks only two-character identifiers.

## Reports & History

- [`CHANGES.md`](CHANGES.md) — Latest build update summary
- [`changes/added.md`](changes/added.md) — Newly added bundle files and code insertions
- [`changes/removed.md`](changes/removed.md) — Removed bundle files and code deletions
- [`changes/changed.md`](changes/changed.md) — Paginated index of all fine-grained code modifications (`changes/changed/part-NNN.md`)
- [`HISTORY.md`](HISTORY.md) — Cumulative history of all detected builds across environments
- [`wasm/`](wasm/README.md) — Per-build WebAssembly analysis of every `.wasm` module referenced by the bundle (sections, imports/exports, function statistics)

| Environment | Checked at (JST) | Build | Main bundle |
|---|---|---|---|
| bloxd.io | 2026-12-31T01:32:26+09:00 | f61kqq.249dffbe | `bundles/bloxd.io/main.js` · 4.36 MB · `404517a5434a…` |
| preprod.bloxd.io | 2026-12-31T01:33:17+09:00 | f61kqq.249dffbe | `bundles/preprod.bloxd.io/main.js` · 4.36 MB · `404517a5434a…` |
| staging.bloxd.io | 2026-12-31T01:33:18+09:00 | f61kqq.249dffbe | `bundles/staging.bloxd.io/main.js` · 4.36 MB · `404517a5434a…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/f61kqq.main.249dffbe.js
  - file: `bundles/bloxd.io/main.js` · 4,566,857 bytes (4.36 MB)
  - sha256: `404517a5434a547c0d6bc6e2c27cd979de316a632679ba17e61d235900b462b2`
  - archived build files: 799 (53.92 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 10 (20.72 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/f61kqq.main.249dffbe.js
  - file: `bundles/preprod.bloxd.io/main.js` · 4,566,857 bytes (4.36 MB)
  - sha256: `404517a5434a547c0d6bc6e2c27cd979de316a632679ba17e61d235900b462b2`
  - archived build files: 799 (53.92 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 10 (20.72 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/f61kqq.main.249dffbe.js
  - file: `bundles/staging.bloxd.io/main.js` · 4,566,857 bytes (4.36 MB)
  - sha256: `404517a5434a547c0d6bc6e2c27cd979de316a632679ba17e61d235900b462b2`
  - archived build files: 799 (53.92 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 10 (20.72 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
