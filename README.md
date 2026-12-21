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
| bloxd.io | 2026-12-22T06:32:08+09:00 | 6mv4m.1f885a5a | `bundles/bloxd.io/main.js` · 4.23 MB · `d593594ed4c4…` |
| preprod.bloxd.io | 2026-12-22T06:32:47+09:00 | 6mv4m.1f885a5a | `bundles/preprod.bloxd.io/main.js` · 4.23 MB · `d593594ed4c4…` |
| staging.bloxd.io | 2026-12-22T06:32:48+09:00 | 6mv4m.1f885a5a | `bundles/staging.bloxd.io/main.js` · 4.23 MB · `d593594ed4c4…` |

## Main bundle details

1. The Worker is configured to use the existing KV namespace `bloxd-fetcher-state`; no R2 bucket is required.
2. Install Wrangler and authenticate: `npm install`, then `npx wrangler login`.
3. Add production secrets:
   - `npx wrangler secret put DISCORD_BUNDLE_WEBHOOK`
   - `npx wrangler secret put ADMIN_TOKEN`
4. Deploy: `npm run deploy`.

### Using var.txt locally

Put either a raw Discord webhook URL on one line, or use:
```ini
DISCORD_BUNDLE_WEBHOOK=https://discord.com/api/webhooks/...
ADMIN_TOKEN=your-long-random-secret
```
Then run `npm run secrets:local`. This creates the gitignored `.dev.vars` file that Wrangler reads locally. Never commit or share `var.txt` or `.dev.vars`. Cloudflare production does not read local files, so use Wrangler secrets for production.

## Dashboard and API

- `/` — HTTP 404 (the Worker is API-only; use the separate Vercel site)
- `/health` — health check
- `/api/status` — latest environment and aggregate status
- `/api/events` — recent asset changes
- `/api/archive/tree`, `/api/archive/file`, `/api/archive/commits`, `/api/archive/diff` — GitHub-backed source browsing and commit diffs
- `/api/advanced-stats` — Update Log, social shard and incident telemetry

## Storage

- KV binding `STATE`: scan state, asset fingerprints, bounded discovery queue, recent event history, and base64-encoded copies of new/changed assets.
- Asset copies are stored under `archive:` keys in the same namespace. Each fetched asset is capped at 12 MiB so its base64 representation remains below KV's per-value limit.

## Limits and honest scope

This is a source-driven asset fetcher, not a browser network recorder. It can discover resources referenced in fetched HTML, JS, and CSS, but cannot guarantee discovery of every runtime-generated URL, authenticated resource, WebSocket message, or asset selected only after a user interaction. The per-run asset limit and maximum file size are configurable in `wrangler.toml`. Failed assets are retried up to three times.

No GitHub token is needed for runtime monitoring. No Discord webhook or admin token belongs in source control.


## Full build archive and analysis engine

The repository now includes the upstream monitor's build-analysis pipeline, adapted to this repository:

- Production, preprod and staging bundle discovery.
- Webpack lazy JS/CSS chunk enumeration and stable logical file paths.
- Beautified source snapshots with SHA-256 metadata.
- Permanent Git history for each detected build.
- Added, removed and changed-file reports, plus paginated fine-grained diffs.
- WebAssembly discovery and per-module section/import/export/function analysis.
- Automated GitHub Actions runs on Worker dispatch, manual dispatch and a five-hour fallback schedule.

### Cloudflare Worker secret

Add a GitHub fine-grained personal access token as a Worker secret named `GITHUB_TOKEN`. Scope it to **this repository only** with **Contents: Read and write** and **Actions: Read-only**. The Worker uses it to dispatch build changes to this repository and inspect this repository’s workflow runs. The Entries update-state monitor reads the public `imu31465/Bloxd-Data` raw file; it does not dispatch to or write to that repository. The token is not stored in the repository or KV.

In Cloudflare Dashboard: Workers & Pages → `bloxd-build-fetcher` → Settings → Variables and Secrets → Add → Secret. Name: `GITHUB_TOKEN`. Paste the token as the secret value and save. If the token is not configured, public Bloxd availability and Update Log checks can still run, but GitHub dispatch and workflow-failure monitoring are limited.

GitHub Actions uses its built-in `GITHUB_TOKEN` with repository Contents write permission; no second GitHub secret is needed there.

### Storage note

The Worker KV archive remains a bounded operational cache. GitHub commits are the durable source archive. Each snapshot can be large, and the GitHub repository will grow as builds change; this is not an unlimited-storage service.


## Separate website

The static dashboard is deployed separately on Cloudflare Pages at `https://bloxd-build-observatory.pages.dev`. The static app in `site/index.html` calls the Worker API at `https://bloxd-build-fetcher.bloxd-io.workers.dev`.

The Worker root path deliberately returns HTTP 404. Its data endpoints remain available to the separate dashboard: `/health`, `/api/status`, `/api/events`, `/api/assets`, `/api/asset?url=...`, and `/api/diff?url=...&eventAt=...`. The manual scan endpoint and dashboard route have been removed.

## Code explorer and diffs

The Vercel site provides environment status, asset search, archived source viewing, and a change history. For changes detected after this update, the Worker stores the previous archive key alongside the new archive key. The diff endpoint aligns source lines and reports added/removed character counts for paired replacement lines. Older events created before previous archive keys were recorded cannot be reconstructed by this new diff endpoint.

The Worker has one one-minute Cron Trigger. Availability and social-shard monitoring run on their own short cadence; a KV-backed gate starts the build/archive scan every five elapsed hours (within one minute of the target). GitHub Actions also has a five-hour fallback schedule and starts immediately when the Worker dispatches a detected change. GitHub schedule times are approximate because GitHub may delay scheduled jobs.


## Advanced monitoring parity

The Worker also runs the upstream monitor's Update Log parser, production scheduled-release reminders, preprod Update Log checks, 29 social-shard probes, frontend availability checks, incident/recovery notifications, notification deduplication, retry handling, and GitHub Actions failure monitoring for this repository. Fast availability checks run on the minute trigger; build/archive checks run on the five-hour trigger. The advanced telemetry is exposed at `/api/advanced-stats`.
