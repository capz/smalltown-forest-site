from html.parser import HTMLParser
from pathlib import Path
import re
from urllib.parse import urlsplit


class SiteLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.references = []

    def handle_starttag(self, tag, attributes):
        attributes = dict(attributes)
        if "id" in attributes:
            self.ids.add(attributes["id"])
        for name in ("href", "src"):
            if name in attributes:
                self.references.append(attributes[name])


root = Path(__file__).resolve().parents[1]
html = SiteLinks()
html.feed((root / "index.html").read_text(encoding="utf-8"))
css = (root / "style.css").read_text(encoding="utf-8")
html.references.extend(re.findall(r'url\(["\']?([^"\'\s)]+)', css))

errors = set()
for reference in html.references:
    url = urlsplit(reference)
    if url.scheme or url.netloc:
        continue
    if url.path and not (root / url.path).exists():
        errors.add(f"Missing file: {url.path}")
    if not url.path and url.fragment and url.fragment not in html.ids:
        errors.add(f"Missing anchor: {url.fragment}")

if errors:
    raise SystemExit("\n".join(sorted(errors)))

print("Static site links are valid.")
