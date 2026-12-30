#!/usr/bin/env python3
"""
Import Notion Markdown exports into assets/content/research/<slug>.md

In Notion: page ⋯ → Export → Markdown & CSV → export each idea page (or one parent page).

Usage:
  python3 scripts/notion-import-to-ideas.py ~/Downloads/*.md
  python3 scripts/notion-import-to-ideas.py ~/Downloads/ExportBlock-abc/**/*.md
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "assets/content/research"

# Notion export filename (stem, lower) → site slug
ALIASES: dict[str, str] = {
    "personal intelligence platform": "personal-intelligence-platform",
    "thought driven computing": "thought-driven-computing",
    "world models": "world-models",
    "physical ai robotics": "physical-ai-robotics",
    "physical ai & robotics": "physical-ai-robotics",
    "continual learning": "continual-learning",
}


def norm(s: str) -> str:
    s = s.replace("_", " ")
    s = re.sub(r"[^a-zA-Z0-9&]+", " ", s)
    return re.sub(r"\s+", " ", s).strip().lower()


def slug_for(path: Path) -> str | None:
    stem = norm(path.stem)
    if stem in ALIASES:
        return ALIASES[stem]
    for key, slug in ALIASES.items():
        if key in stem or stem in key:
            return slug
    return None


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 1
    DEST.mkdir(parents=True, exist_ok=True)
    imported = 0
    for arg in sys.argv[1:]:
        p = Path(arg).expanduser()
        files = [p] if p.is_file() else list(p.rglob("*.md"))
        for md in files:
            slug = slug_for(md)
            if not slug:
                print(f"skip (unknown name): {md}")
                continue
            out = DEST / f"{slug}.md"
            out.write_text(md.read_text(encoding="utf-8"), encoding="utf-8")
            print(f"→ {out.relative_to(ROOT)}  (from {md.name})")
            imported += 1
    if not imported:
        print("No files imported. Rename exports to match page titles or pass explicit paths.")
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())