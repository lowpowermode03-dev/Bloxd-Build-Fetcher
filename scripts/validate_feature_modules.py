from pathlib import Path
import re
import sys

ROOT = Path("site")
FEATURES = ROOT / "features"
MODULES = ROOT / "js" / "features"
errors = []
html_files = sorted(p for p in FEATURES.glob("[0-9][0-9]-*.html"))
js_files = sorted(p for p in MODULES.glob("[0-9][0-9]-*.js"))
if len(html_files) != 95:
    errors.append(f"Expected 95 feature HTML pages, found {len(html_files)}")
if len(js_files) != 95:
    errors.append(f"Expected 95 feature JS modules, found {len(js_files)}")
for page in html_files:
    module_name = page.stem + ".js"
    module = MODULES / module_name
    if not module.is_file():
        errors.append(f"{page}: missing matching module {module}")
        continue
    source = page.read_text(encoding="utf-8")
    expected = "../js/features/" + module_name
    if expected not in source:
        errors.append(f"{page}: does not load its matching module")
    for asset in re.findall(r'(?:src|href)="([^"]+)"', source):
        if asset.startswith(("http:", "https:", "data:", "#")):
            continue
        target = (page.parent / asset.split("?", 1)[0]).resolve()
        if not target.is_file():
            errors.append(f"{page}: missing local asset {asset}")
    js = module.read_text(encoding="utf-8")
    if "mountFeature" not in js:
        errors.append(f"{module}: does not mount a feature")
for module in js_files:
    if not (MODULES / "runtime.js").is_file():
        errors.append("Missing shared feature runtime")
        break
if not (FEATURES / "index.html").is_file():
    errors.append("Missing feature library index")
if errors:
    print("\\n".join(errors))
    sys.exit(1)
print(f"Validated {len(html_files)} HTML pages and {len(js_files)} matching JavaScript modules.")
