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
| bloxd.io | 2026-12-30T21:01:15+09:00 | sc9uua.5741bbec | `bundles/bloxd.io/main.js` · 4.37 MB · `2c3ab40d1291…` |
| preprod.bloxd.io | 2026-12-30T21:02:04+09:00 | vzkonn.8dead62b | `bundles/preprod.bloxd.io/main.js` · 4.30 MB · `42d258854880…` |
| staging.bloxd.io | 2026-12-30T21:02:04+09:00 | sc9uua.5741bbec | `bundles/staging.bloxd.io/main.js` · 4.37 MB · `2c3ab40d1291…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/sc9uua.main.5741bbec.js
  - file: `bundles/bloxd.io/main.js` · 4,577,660 bytes (4.37 MB)
  - sha256: `2c3ab40d1291c66ffa04733071958c53f599429a48060381fa6654f4e543257a`
  - archived build files: 797 (61.03 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 10 (20.66 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/vzkonn.main.8dead62b.js
  - file: `bundles/preprod.bloxd.io/main.js` · 4,513,890 bytes (4.30 MB)
  - sha256: `42d2588548809f3007779bfc67d0752d034c510aa141671d858fb9a56d0ffc05`
  - archived build files: 797 (60.98 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 10 (20.66 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/sc9uua.main.5741bbec.js
  - file: `bundles/staging.bloxd.io/main.js` · 4,577,660 bytes (4.37 MB)
  - sha256: `2c3ab40d1291c66ffa04733071958c53f599429a48060381fa6654f4e543257a`
  - archived build files: 797 (61.03 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 10 (20.66 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
