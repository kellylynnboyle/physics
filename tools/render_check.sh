#!/bin/sh
# Render every Cornell notes .docx to PDF and page images for a layout check.
# Usage: tools/render_check.sh <output-dir>
set -e
OUT="${1:?output dir}"; rm -rf "$OUT"; mkdir -p "$OUT"
soffice --headless --convert-to pdf --outdir "$OUT" units/*/*.docx >/dev/null 2>&1
for f in "$OUT"/*.pdf; do
  echo "$(basename "$f"): $(pdfinfo "$f" 2>/dev/null | awk '/Pages/{print $2}') pages"
  pdftoppm -r "${DPI:-45}" -png "$f" "${f%.pdf}" 2>/dev/null
done
