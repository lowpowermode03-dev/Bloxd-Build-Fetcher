from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]


class WorkerApiSurfaceTests(unittest.TestCase):
    def test_worker_is_api_only_and_dashboard_is_separate(self):
        source = (ROOT / "src" / "index.js").read_text(encoding="utf-8")
        self.assertIn('import { runAdvancedChecks, getAdvancedStats }', source)
        self.assertIn('url.pathname === "/api/archive/tree"', source)
        self.assertIn('url.pathname === "/api/archive/diff"', source)
        self.assertIn('url.pathname === "/api/advanced-stats"', source)
        self.assertNotIn('url.pathname === "/api/scan"', source)
        self.assertNotIn('const DASHBOARD =', source)
        self.assertIn('return json({ error: "Not found" }, 404)', source)

    def test_separate_frontend_calls_worker_api(self):
        site = (ROOT / "site" / "index.html").read_text(encoding="utf-8")
        core = (ROOT / "site" / "js" / "core.js").read_text(encoding="utf-8")
        explorer = (ROOT / "site" / "js" / "explorer.js").read_text(encoding="utf-8")
        self.assertIn('export const API_BASE="https://bloxd-build-fetcher.bloxd-io.workers.dev"', core)
        self.assertIn('/api/archive/file?path=', explorer)
        self.assertIn('/api/archive/diff?sha=', explorer)
        self.assertIn('<script type="module" src="/js/app.js"></script>', site)
        self.assertNotIn('Scan now', site)


if __name__ == "__main__":
    unittest.main()
