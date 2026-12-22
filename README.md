# Bloxd Build Fetcher

See [FEATURE_PARITY.md](FEATURE_PARITY.md) for the monitoring and archive capability checklist.

The Cloudflare Worker fetches live Bloxd production, preprod, and staging assets directly. GitHub Actions runs the Python archive/diff pipeline against those live Bloxd hosts and stores every build snapshot in this repository. This project does not use another monitor repository as a source of Bloxd code.

The Worker runs on a 30-minute schedule. It monitors main bundle changes, production and preprod Update Logs, scheduled releases, the Bloxd homepage, and the 29 social shards. Changed builds dispatch this repository's own archive workflow.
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
| bloxd.io | 2026-12-22T06:32:08+09:00 | 6mv4m.1f885a5a | `bundles/bloxd.io/main.js` · 4.23 MB · `d593594ed4c4…` |
| preprod.bloxd.io | 2026-12-22T06:32:47+09:00 | 6mv4m.1f885a5a | `bundles/preprod.bloxd.io/main.js` · 4.23 MB · `d593594ed4c4…` |
| staging.bloxd.io | 2026-12-22T06:32:48+09:00 | 6mv4m.1f885a5a | `bundles/staging.bloxd.io/main.js` · 4.23 MB · `d593594ed4c4…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/6mv4m.main.1f885a5a.js
  - file: `bundles/bloxd.io/main.js` · 4,430,269 bytes (4.23 MB)
  - sha256: `d593594ed4c41401dd7b32f4d9a328f9358ede0353f68807eb1cfddac886c198`
  - archived build files: 784 (52.56 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 10 (19.79 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/6mv4m.main.1f885a5a.js
  - file: `bundles/preprod.bloxd.io/main.js` · 4,430,269 bytes (4.23 MB)
  - sha256: `d593594ed4c41401dd7b32f4d9a328f9358ede0353f68807eb1cfddac886c198`
  - archived build files: 784 (52.56 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 10 (19.79 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/6mv4m.main.1f885a5a.js
  - file: `bundles/staging.bloxd.io/main.js` · 4,430,269 bytes (4.23 MB)
  - sha256: `d593594ed4c41401dd7b32f4d9a328f9358ede0353f68807eb1cfddac886c198`
  - archived build files: 784 (52.56 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 10 (19.79 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
