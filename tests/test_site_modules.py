import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"


class ModularSiteTests(unittest.TestCase):
    def test_html_uses_external_assets_only(self):
        html = (SITE / "index.html").read_text(encoding="utf-8")
        self.assertIn('<script type="module" src="/js/app.js"></script>', html)
        self.assertNotIn("<style>", html)
        self.assertNotIn("<script>", html)
        for path in re.findall(r'(?:src|href)="(/(?:js|styles)/[^"]+)"', html):
            self.assertTrue((SITE / path.lstrip("/")).is_file(), path)

    def test_all_javascript_imports_resolve(self):
        for file in (SITE / "js").glob("*.js"):
            source = file.read_text(encoding="utf-8")
            for target in re.findall(r'from\s+["\'](\.\.?/[^"\']+)["\']', source):
                self.assertTrue((file.parent / target).resolve().is_file(), f"{file}: {target}")

    def test_styles_are_separate_and_neutral(self):
        for name in ("base.css", "theme.css", "responsive.css"):
            self.assertTrue((SITE / "styles" / name).is_file())
        css = "\n".join(p.read_text(encoding="utf-8") for p in (SITE / "styles").glob("*.css"))
        self.assertNotIn("radial-gradient(", css)
        self.assertNotIn("neon", css.lower())


if __name__ == "__main__":
    unittest.main()
