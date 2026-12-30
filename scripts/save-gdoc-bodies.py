#!/usr/bin/env python3
"""Write .txt from *.body files and convert to assets/content/research/*.md"""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "scripts/gdoc-raw"
OUT = ROOT / "assets/content/research"
CONVERTER = ROOT / "scripts/gdoc-text-to-md.py"

SLUGS = [
    "world-models",
    "physical-ai-robotics",
    "continual-learning",
]


def main() -> int:
    for slug in SLUGS:
        body = RAW / f"{slug}.body"
        if not body.exists():
            print(f"missing {body}")
            continue
        txt = RAW / f"{slug}.txt"
        txt.write_text(body.read_text(encoding="utf-8"), encoding="utf-8")
        md = OUT / f"{slug}.md"
        subprocess.run([sys.executable, str(CONVERTER), str(txt), str(md)], check=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())