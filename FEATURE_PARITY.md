# Monitoring feature coverage

This implementation keeps the useful monitoring capabilities of the reference monitor while using this repository as the only GitHub archive target. It does not read, dispatch to, or depend on another monitor repository.

## Live Bloxd sources

- Production: `bloxd.io`
- Preproduction: `preprod.bloxd.io`
- Staging: `staging.bloxd.io`
- Social availability: `social1.bloxd.io` through `social29.bloxd.io`

## Monitoring and alerts

- Main bundle/build identity detection across all three environments.
- Production Update Log parsing, new-entry alerts, future/scheduled entry alerts, overdue schedule reminders, and periodic refresh.
- Preprod Update Log baseline, build-change, retry, and newly published entry notices.
- Production homepage availability checks, incident escalation, and recovery reporting.
- Rotating social-shard checks, escalation to fleet checks, persistent single-shard alerts, broad HTTP 403/429 probe-block detection, incident reminders, and recovery history.
- GitHub Actions failure detection for this repository.
- Deduplicated Discord notifications, retry-aware webhook delivery, task-specific error details, and monitoring-gap detection.
- Build-change dispatch to this repository's own GitHub Actions workflow.

## Archive and analysis

- Direct live-site bundle and asset discovery/fetching.
- Stable logical paths for main bundles and Webpack chunks.
- Original URLs, hashes, sizes, and environment manifests.
- Beautified JavaScript/CSS archive files.
- Added, removed, and changed reports with paginated fine-grained diffs.
- Cumulative build history and immutable Git commit history.
- WebAssembly module discovery and static analysis.
- Per-file Git history and commit diffs in the Observatory API.
- Image, video, audio, PDF, font, text/code, and binary file-aware explorer previews.

## Deliberate differences

- The Worker and GitHub Actions run every 30 minutes, matching this project's requested cadence. The reference implementation used a one-minute Worker schedule.
- The reference's separate Entries-data integration is intentionally excluded. It depends on a different repository and is not part of this Bloxd build archive.
- The Worker root returns 404; the Observatory is a separate frontend.
- Normal scans are quiet. Discord is reserved for meaningful build/update events, persistent incidents, failures, and recoveries.

## Runtime configuration

Required:
- KV binding: `STATE`
- Secret: `DISCORD_BUNDLE_WEBHOOK`

Recommended:
- Secret: `GITHUB_TOKEN` with access to this repository's Contents and Actions APIs. Without it, public archive reads still work, but dispatch and Actions failure monitoring are limited.

The Worker source is `src/index.js` plus `src/advanced-monitor.js`; the archive pipeline is `scripts/monitor.py`.
