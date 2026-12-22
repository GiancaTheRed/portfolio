#!/bin/sh
# Renders email-signature.html to anteprime/firma-email.png (960x240, 480x120 at double resolution) with headless Chrome
cd "$(dirname "$0")/../.."
CHROME="${CHROME_PATH:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
TMP=$(mktemp -d)
mkdir -p anteprime
"$CHROME" --headless=new --hide-scrollbars --user-data-dir="$TMP" --allow-file-access-from-files \
  --window-size=480,120 --force-device-scale-factor=2 --virtual-time-budget=3000 \
  --screenshot="$PWD/anteprime/firma-email.png" "file://$PWD/scripts/og/email-signature.html" 2>/dev/null
rm -rf "$TMP"
echo "anteprime/firma-email.png updated"
