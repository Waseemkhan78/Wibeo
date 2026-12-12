"""Dependency-free structural checks for the Wibeo static site."""
from html.parser import HTMLParser
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]


class SiteParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.local_refs = []
        self.anchors = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        element_id = attributes.get("id")
        if element_id:
            self.ids.add(element_id)
        if tag == "a":
            href = attributes.get("href", "")
            self.anchors.append(href)
        for attr in ("src", "href"):
            ref = attributes.get(attr, "")
            if ref and not ref.startswith(("#", "http://", "https://", "mailto:", "tel:", "data:", "javascript:")):
                self.local_refs.append(ref.split("?", 1)[0].split("#", 1)[0])


def fail(message):
    print(f"FAIL: {message}")
    return 1


def main():
    index = ROOT / "index.html"
    if not index.is_file():
        return fail("index.html is missing")
    parser = SiteParser()
    parser.feed(index.read_text(encoding="utf-8"))

    missing_anchors = [href for href in parser.anchors if href.startswith("#") and href[1:] not in parser.ids]
    if missing_anchors:
        return fail(f"unresolved internal anchors: {missing_anchors}")

    broken_refs = sorted({ref for ref in parser.local_refs if ref and not (ROOT / ref).is_file()})
    if broken_refs:
        return fail(f"missing local files: {broken_refs}")

    required_ids = {"main", "services", "work", "about", "approach", "contact", "contact-form", "form-status"}
    missing_ids = sorted(required_ids - parser.ids)
    if missing_ids:
        return fail(f"required page/form IDs missing: {missing_ids}")

    script = ROOT / "script.js"
    config = ROOT / "config.js"
    if not script.is_file() or not config.is_file():
        return fail("script.js or config.js is missing")

    print(f"PASS: {len(parser.ids)} IDs, {len(parser.anchors)} links, local asset paths and key form sections checked.")
    print("NOTE: This is a structural smoke check, not a full browser or accessibility audit.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
