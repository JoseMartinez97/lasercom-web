#!/usr/bin/env bash
# Cuts the two variable fonts down to what the site uses (Latin text, the
# weights and widths in the design) so they arrive with the first screen.
# Run after updating either font. Needs: pip install fonttools brotli
set -euo pipefail
cd "$(dirname "$0")/.."
out=src/assets/fonts
tmp=$(mktemp -d)
unicodes="U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+2013-2014,U+2018-201A,U+201C-201E,U+2022,U+2026,U+2032-2033,U+20AC,U+2122,U+2190-2193,U+2197,U+2212,U+2215"
fonttools varLib.instancer -q -o "$tmp/archivo.ttf" \
  node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2 \
  wght=400:800 wdth=100:125
fonttools varLib.instancer -q -o "$tmp/mono.ttf" \
  node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2 \
  wght=400:700
for f in archivo mono; do
  pyftsubset "$tmp/$f.ttf" --unicodes="$unicodes" --flavor=woff2 \
    --layout-features='kern,liga,calt,ccmp,locl,mark,mkmk,tnum' \
    --output-file="$out/$f.woff2"
done
rm -r "$tmp"
ls -l "$out"
