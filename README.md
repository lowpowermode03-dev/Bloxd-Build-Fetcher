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
| bloxd.io | 2027-01-01T01:01:19+09:00 | emduab.0f45d2ca | `bundles/bloxd.io/main.js` · 5.94 MB · `138fd89d968f…` |
| preprod.bloxd.io | 2027-01-01T01:02:24+09:00 | emduab.0f45d2ca | `bundles/preprod.bloxd.io/main.js` · 5.94 MB · `138fd89d968f…` |
| staging.bloxd.io | 2027-01-01T01:02:25+09:00 | emduab.0f45d2ca | `bundles/staging.bloxd.io/main.js` · 5.94 MB · `138fd89d968f…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/emduab.main.0f45d2ca.js
  - file: `bundles/bloxd.io/main.js` · 6,226,296 bytes (5.94 MB)
  - sha256: `138fd89d968f34b824535e04896e400def365845eb283d8a155bab32b01e37fa`
  - archived build files: 802 (55.59 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 10 (20.74 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/emduab.main.0f45d2ca.js
  - file: `bundles/preprod.bloxd.io/main.js` · 6,226,296 bytes (5.94 MB)
  - sha256: `138fd89d968f34b824535e04896e400def365845eb283d8a155bab32b01e37fa`
  - archived build files: 802 (55.59 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 10 (20.74 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/emduab.main.0f45d2ca.js
  - file: `bundles/staging.bloxd.io/main.js` · 6,226,296 bytes (5.94 MB)
  - sha256: `138fd89d968f34b824535e04896e400def365845eb283d8a155bab32b01e37fa`
  - archived build files: 802 (55.59 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 10 (20.74 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
