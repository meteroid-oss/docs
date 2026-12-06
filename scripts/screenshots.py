#!/usr/bin/env python3
"""List the screenshots the docs still need, or mark ready those whose image exists.

  python3 scripts/screenshots.py            # list every placeholder still to capture
  python3 scripts/screenshots.py --ready    # add `ready` to tags whose images/screenshots/<id>.png exists
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
TAG = re.compile(r"<Screenshot\b.*?/>", re.S)
ID = re.compile(r'\bid="([^"]+)"')
SHOWS = re.compile(r'\bshows="([^"]*)"')

mark = "--ready" in sys.argv
todo = 0
for page in sorted(ROOT.rglob("*.mdx")):
    text = page.read_text()
    def visit(m):
        global todo
        tag = m.group(0)
        if re.search(r"\bready\b", re.sub(r'"[^"]*"', "", tag)):
            return tag
        shot = ID.search(tag).group(1)
        if mark and (ROOT / "images/screenshots" / f"{shot}.png").exists():
            return tag[:-2].rstrip() + " ready />"
        todo += 1
        shows = SHOWS.search(tag)
        print(f"{page.relative_to(ROOT)}\t{shot}\t{shows.group(1) if shows else ''}")
        return tag
    new = TAG.sub(visit, text)
    if mark and new != text:
        page.write_text(new)
print(f"{todo} screenshot(s) to capture", file=sys.stderr)
