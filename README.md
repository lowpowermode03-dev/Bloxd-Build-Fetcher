# Bloxd Build Fetcher

A Cloudflare Worker that checks Bloxd environments, discovers referenced frontend assets, fingerprints them with SHA-256, archives new/changed bytes in the existing KV namespace, and sends Discord notifications.

## Monitored environments

Default targets:
- https://bloxd.io
- https://preprod.bloxd.io
- https://staging.bloxd.io

The Worker checks each homepage every five hours to keep routine KV usage lower on the free tier. It discovers script, stylesheet, image, font, JSON, WASM, and other statically referenced resources. JavaScript and CSS are scanned recursively for additional asset references. A bounded queue processes assets across scheduled runs to avoid trying to download an entire build in one invocation.

## Cloudflare setup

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

The static dashboard lives in `site/` and is intended to be deployed as a separate Vercel project. In Vercel, import this repository and set **Root Directory** to `site`. No build command is required; it is a static HTML app. The dashboard calls the Worker API at `https://bloxd-build-fetcher.bloxd-io.workers.dev`.

The Worker root path deliberately returns HTTP 404. Its data endpoints remain available to the separate dashboard: `/health`, `/api/status`, `/api/events`, `/api/assets`, `/api/asset?url=...`, and `/api/diff?url=...&eventAt=...`. The manual scan endpoint and dashboard route have been removed.

## Code explorer and diffs

The Vercel site provides environment status, asset search, archived source viewing, and a change history. For changes detected after this update, the Worker stores the previous archive key alongside the new archive key. The diff endpoint aligns source lines and reports added/removed character counts for paired replacement lines. Older events created before previous archive keys were recorded cannot be reconstructed by this new diff endpoint.

The Worker has two Cron Triggers: a one-minute cadence for availability/social monitoring, and `0 */5 * * *` (UTC) for build/archive updates. GitHub Actions has the same five-hour fallback schedule and also starts immediately when the Worker dispatches a detected change. GitHub Actions schedule times are approximate because GitHub may delay scheduled jobs.


## Advanced monitoring parity

The Worker also runs the upstream monitor's Update Log parser, production scheduled-release reminders, preprod Update Log checks, 29 social-shard probes, frontend availability checks, incident/recovery notifications, notification deduplication, retry handling, and GitHub Actions failure monitoring for this repository. Fast availability checks run on the minute trigger; build/archive checks run on the five-hour trigger. The advanced telemetry is exposed at `/api/advanced-stats`.
