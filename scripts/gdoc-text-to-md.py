#!/usr/bin/env python3
"""Convert Google Docs mobilebasic innerText to Markdown."""
from __future__ import annotations

import re
import sys
from pathlib import Path

DIAG_START = re.compile(r"^[\s]*(flowchart|sequenceDiagram|graph\b)", re.I)
DIAG_END = re.compile(r"^")


def is_heading(line: str) -> int | None:
    s = line.strip()
    if re.match(r"^\d+\.\d+\s+\S", s):
        return 3
    if re.match(r"^\d+\.\s+[A-Z]", s):
        return 2
    if len(s) < 80 and re.match(r"^[A-Z][^.!?]*$", s) and s.isupper() is False:
        if re.match(r"^(Phase \d|Stage \d|Objective|Risk|Metric|Mode|Category|Layer)\b", s, re.I):
            return 3
    return None


def text_to_markdown(text: str) -> str:
    text = text.replace("\u00a0", " ")
    lines = text.split("\n")
    out: list[str] = []
    in_fence = False
    i = 0
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        if DIAG_END.match(stripped):
            if in_fence:
                out.append("```")
                out.append("")
                in_fence = False
            i += 1
            continue

        if not in_fence and (DIAG_START.search(stripped) or stripped.startswith("flowchart")):
            cleaned = re.sub(r"^[\s]+", "", stripped)
            lang = "mermaid" if cleaned.startswith(("flowchart", "sequenceDiagram", "graph")) else "text"
            out.append(f"```{lang}")
            out.append(cleaned)
            in_fence = True
            i += 1
            continue

        if in_fence:
            out.append(re.sub(r"^[\s]+", "", line).rstrip())
            i += 1
            continue

        if not stripped:
            if out and out[-1] != "":
                out.append("")
            i += 1
            continue

        if stripped.startswith("•") or stripped.startswith("-"):
            out.append(stripped)
            i += 1
            continue

        level = is_heading(stripped)
        if level:
            prefix = "#" * level
            if level == 2 and re.match(r"^\d+\.\s+", stripped):
                stripped = re.sub(r"^\d+\.\s+", "", stripped)
            elif level == 3 and re.match(r"^\d+\.\d+\s+", stripped):
                stripped = re.sub(r"^\d+\.\d+\s+", "", stripped)
            out.append(f"{prefix} {stripped}")
            out.append("")
            i += 1
            continue

        if re.match(r"^[A-Z][a-z].*:\s*$", stripped) or (
            ":" in stripped and len(stripped) < 120 and stripped.count(".") == 0
        ):
            out.append(f"**{stripped.rstrip(':')}**")
            i += 1
            continue

        out.append(stripped)
        i += 1

    if in_fence:
        out.append("```")

    md = "\n".join(out)
    md = re.sub(r"\n{3,}", "\n\n", md)
    return md.strip() + "\n"


def main() -> int:
    if len(sys.argv) < 3:
        print("Usage: gdoc-text-to-md.py <input.txt> <output.md>")
        return 1
    src = Path(sys.argv[1]).read_text(encoding="utf-8")
    if src.lstrip().startswith("{"):
        import json

        src = json.loads(src)["result"]["value"]
    md = text_to_markdown(src)
    Path(sys.argv[2]).write_text(md, encoding="utf-8")
    print(f"wrote {sys.argv[2]} ({len(md)} chars)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())