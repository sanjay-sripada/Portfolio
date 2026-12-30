#!/usr/bin/env python3
"""Write assets/content/research/<slug>.md from research.json (summary seed). Replace with Notion exports."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
IDEAS_JSON = ROOT / "assets/data/research.json"
OUT_DIR = ROOT / "assets/content/research"

SECTIONS = [
    ("The problem", "problem"),
    ("Who it's for", "audience"),
    ("What we'd build", "solution"),
    ("Why now / edge", "differentiation"),
]


def main() -> None:
    data = json.loads(IDEAS_JSON.read_text(encoding="utf-8"))
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for idea in data.get("topics", data.get("ideas", [])):
        slug = idea["slug"]
        parts = []
        if idea.get("pitch"):
            parts.append(idea["pitch"] + "\n")
        for heading, key in SECTIONS:
            text = (idea.get(key) or "").strip()
            if not text:
                continue
            parts.append(f"## {heading}\n\n{text}\n")
        path = OUT_DIR / f"{slug}.md"
        path.write_text("\n".join(parts).strip() + "\n", encoding="utf-8")
        print(f"wrote {path.relative_to(ROOT)}")


if __name__ == "__main__":
    main()