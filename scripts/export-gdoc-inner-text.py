#!/usr/bin/env python3
"""Extract result.value from browser CDP Runtime.evaluate JSON dumps."""
import json
import sys
from pathlib import Path


def main() -> int:
    if len(sys.argv) != 3:
        print("Usage: export-gdoc-inner-text.py <cdp.json> <out.txt>")
        return 1
    raw = Path(sys.argv[1]).read_text(encoding="utf-8").strip()
    # Agent-tool dumps may append metadata after the JSON object.
    decoder = json.JSONDecoder()
    data, _ = decoder.raw_decode(raw)
    text = data["result"]["value"]
    if isinstance(text, str) and text.startswith('"'):
        text = json.loads(text)
    Path(sys.argv[2]).write_text(text, encoding="utf-8")
    print(f"wrote {sys.argv[2]} ({len(text)} chars)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())