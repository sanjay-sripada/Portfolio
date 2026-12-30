#!/usr/bin/env python3
"""Convert all scripts/gdoc-raw/*.txt to assets/content/research/<slug>.md"""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "scripts/gdoc-raw"
OUT = ROOT / "assets/content/research"
CONVERTER = ROOT / "scripts/gdoc-text-to-md.py"

MAP = {
    "personal-intelligence-platform": "personal-intelligence-platform",
    "thought-driven-computing": "thought-driven-computing",
    "world-models": "world-models",
    "physical-ai-robotics": "physical-ai-robotics",
    "continual-learning": "continual-learning",
}


def main() -> int:
    missing = []
    for slug in MAP:
        src = RAW / f"{slug}.txt"
        if not src.exists():
            missing.append(slug)
            continue
        dest = OUT / f"{slug}.md"
        subprocess.run([sys.executable, str(CONVERTER), str(src), str(dest)], check=True)
    if missing:
        print("Missing raw text:", ", ".join(missing))
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())