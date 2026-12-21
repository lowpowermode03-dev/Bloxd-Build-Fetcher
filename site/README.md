# Bloxd Build Observatory

The static frontend is deployed separately on Cloudflare Pages:

- https://bloxd-build-observatory.pages.dev

It calls the Worker API at `https://bloxd-build-fetcher.bloxd-io.workers.dev`. The Worker root is intentionally API-only and returns HTTP 404.

This is a Direct Upload Pages project. Updating `site/index.html` in GitHub does not automatically publish a new Pages version; deploy the updated static file to the existing Pages project when the site changes.
