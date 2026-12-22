#!/usr/bin/env python3
"""Write gdoc-raw/<slug>.txt from CDP Runtime.evaluate JSON dump."""
import json
import sys
from pathlib import Path

if len(sys.argv) != 3:
    print("Usage: save-gdoc-json.py <cdp.json> <slug>")
    raise SystemExit(1)

data = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
text = data["result"]["value"]
out = Path(__file__).resolve().parents[1] / "scripts/gdoc-raw" / f"{sys.argv[2]}.txt"
out.write_text(text, encoding="utf-8")
print(f"wrote {out} ({len(text)} chars)")