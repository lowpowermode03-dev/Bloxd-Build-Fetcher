# Bloxd Build Fetcher

A Cloudflare Worker that checks Bloxd environments, discovers referenced frontend assets, fingerprints them with SHA-256, archives new/changed bytes to R2, and sends Discord notifications.

## Monitored environments

Default targets:
- https://bloxd.io
- https://preprod.bloxd.io
- https://staging.bloxd.io

The Worker checks each homepage every two minutes. It discovers script, stylesheet, image, font, JSON, WASM, and other statically referenced resources. JavaScript and CSS are scanned recursively for additional asset references. A bounded queue processes assets across scheduled runs to avoid trying to download an entire build in one invocation.

## Cloudflare setup

1. Create a Workers KV namespace for this project and an R2 bucket named `bloxd-build-archive`.
2. Replace `REPLACE_WITH_KV_NAMESPACE_ID` in `wrangler.toml` with the KV namespace ID.
3. Install Wrangler and authenticate: `npm install`, then `npx wrangler login`.
4. Add production secrets:
   - `npx wrangler secret put DISCORD_BUNDLE_WEBHOOK`
   - `npx wrangler secret put ADMIN_TOKEN`
5. Deploy: `npm run deploy`.

### Using var.txt locally

Put either a raw Discord webhook URL on one line, or use:
```ini
DISCORD_BUNDLE_WEBHOOK=https://discord.com/api/webhooks/...
ADMIN_TOKEN=your-long-random-secret
```
Then run `npm run secrets:local`. This creates the gitignored `.dev.vars` file that Wrangler reads locally. Never commit or share `var.txt` or `.dev.vars`. Cloudflare production does not read local files, so use Wrangler secrets for production.

## Dashboard and API

- `/` — dashboard
- `/health` — health check
- `/api/status` — latest environment and aggregate status
- `/api/events` — recent asset changes
- `POST /api/scan` — manually trigger a scan; requires `Authorization: Bearer <ADMIN_TOKEN>`

## Storage

- KV binding `STATE`: scan state, asset fingerprints, bounded discovery queue, and recent event history.
- R2 binding `ARCHIVE`: immutable copies of new/changed assets, keyed by host and content hash.

## Limits and honest scope

This is a source-driven asset fetcher, not a browser network recorder. It can discover resources referenced in fetched HTML, JS, and CSS, but cannot guarantee discovery of every runtime-generated URL, authenticated resource, WebSocket message, or asset selected only after a user interaction. The per-run asset limit and maximum file size are configurable in `wrangler.toml`. Failed assets are retried up to three times.

No GitHub token is needed for runtime monitoring. No Discord webhook or admin token belongs in source control.
