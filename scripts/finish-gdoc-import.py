#!/usr/bin/env python3
"""One-off: paste browser-extracted innerText into RAW_* vars, then run."""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "scripts/gdoc-raw"
OUT = ROOT / "assets/content/research"
CONVERTER = ROOT / "scripts/gdoc-text-to-md.py"

# Populated from Google Docs mobilebasic (browser innerText)
RAW_PHYSICAL = Path(__file__).with_name("gdoc-raw/physical-ai-robotics.txt")
RAW_WORLD = Path(__file__).with_name("gdoc-raw/world-models.txt")
RAW_CONTINUAL = Path(__file__).with_name("gdoc-raw/continual-learning.txt")


def convert(slug: str, src: Path) -> None:
    if not src.is_file() or src.stat().st_size < 5000:
        print(f"skip {slug}: {src} missing or too small ({src.stat().st_size if src.is_file() else 0} bytes)")
        return
    dest = OUT / f"{slug}.md"
    subprocess.run([sys.executable, str(CONVERTER), str(src), str(dest)], check=True)


def main() -> int:
    convert("physical-ai-robotics", RAW_PHYSICAL)
    convert("world-models", RAW_WORLD)
    convert("continual-learning", RAW_CONTINUAL)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())