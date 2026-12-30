#!/bin/sh
# Regenerate idea markdown from scripts/gdoc-raw/<slug>.txt
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
for slug in personal-intelligence-platform thought-driven-computing world-models physical-ai-robotics continual-learning; do
  src="$ROOT/scripts/gdoc-raw/$slug.txt"
  dest="$ROOT/assets/content/research/$slug.md"
  if [ ! -f "$src" ] || [ "$(wc -c <"$src")" -lt 5000 ]; then
    echo "skip $slug (raw text missing or too small)"
    continue
  fi
  python3 "$ROOT/scripts/gdoc-text-to-md.py" "$src" "$dest"
done