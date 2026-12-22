#!/bin/sh
# Renders og-image.html to public/og-image.png with headless Chrome
cd "$(dirname "$0")/../.."
CHROME="${CHROME_PATH:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
TMP=$(mktemp -d)
"$CHROME" --headless=new --hide-scrollbars --user-data-dir="$TMP" --allow-file-access-from-files \
  --window-size=1200,630 --force-device-scale-factor=1 --virtual-time-budget=3000 \
  --screenshot="$PWD/public/og-image.png" "file://$PWD/scripts/og/og-image.html" 2>/dev/null
rm -rf "$TMP"
echo "public/og-image.png updated"
