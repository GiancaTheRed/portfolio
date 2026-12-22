#!/bin/sh
# Renders linkedin-banner.html to anteprime/linkedin-banner.png with headless Chrome
cd "$(dirname "$0")/../.."
CHROME="${CHROME_PATH:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
TMP=$(mktemp -d)
mkdir -p anteprime
"$CHROME" --headless=new --hide-scrollbars --user-data-dir="$TMP" --allow-file-access-from-files \
  --window-size=1584,396 --force-device-scale-factor=1 --virtual-time-budget=3000 \
  --screenshot="$PWD/anteprime/linkedin-banner.png" "file://$PWD/scripts/og/linkedin-banner.html" 2>/dev/null
rm -rf "$TMP"
echo "anteprime/linkedin-banner.png updated"
