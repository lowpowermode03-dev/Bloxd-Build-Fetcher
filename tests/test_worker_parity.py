import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class WorkerParityTests(unittest.TestCase):
    def test_worker_uses_only_our_repository_for_archive_monitoring(self):
        source = (ROOT / "src" / "advanced-monitor.js").read_text(encoding="utf-8")
        self.assertIn('const MONITOR_REPO = "Bloxd-Build-Fetcher";', source)
        self.assertIn('const OWNER = "lowpowermode03-dev";', source)
        self.assertNotIn("imu31465", source)
        self.assertNotIn("Bloxd-Data", source)
        self.assertNotIn("ENTRIES_REPO", source)

    def test_reference_monitoring_capabilities_are_present(self):
        source = (ROOT / "src" / "advanced-monitor.js").read_text(encoding="utf-8")
        required = [
            "checkProductionUpdates",
            "checkPreprodUpdates",
            "checkOverdueSchedules",
            "checkSocial",
            "checkHomeAvailability",
            "checkWorkflowFailures",
            "checkBuildMonitor",
            "dispatchIfNeeded",
            "getStats",
        ]
        for name in required:
            with self.subTest(name=name):
                self.assertIn(name, source)

    def test_worker_runs_on_thirty_minute_schedule(self):
        config = (ROOT / "wrangler.toml").read_text(encoding="utf-8")
        self.assertIn('crons = ["*/30 * * * *"]', config)

    def test_root_dashboard_is_not_exposed_by_worker(self):
        source = (ROOT / "src" / "index.js").read_text(encoding="utf-8")
        self.assertIn('return json({ error: "Not found" }, 404);', source)


if __name__ == "__main__":
    unittest.main()
