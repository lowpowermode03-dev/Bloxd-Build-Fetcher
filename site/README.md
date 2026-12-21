# Bloxd Build Observatory

Static frontend for the Bloxd Build Fetcher API.

## Deploy to Vercel

1. Import `lowpowermode03-dev/Bloxd-Build-Fetcher` as a Vercel project.
2. Set **Root Directory** to `site`.
3. Leave the framework preset as **Other** and leave build/output commands empty.
4. Deploy.

The dashboard calls the Worker API at `https://bloxd-build-fetcher.bloxd-io.workers.dev`. The Worker root returns 404; the dashboard uses only its API endpoints.
