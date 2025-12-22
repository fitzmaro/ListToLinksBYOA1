#!/bin/bash
# Download store logos from reliable sources

cd "$(dirname "$0")/public/store-icons"

UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"

download_logo() {
  local filename=$1
  local url=$2
  local svg_file="${filename}.svg"
  
  if [ -f "$svg_file" ] && grep -q "<?xml\|<svg" "$svg_file" 2>/dev/null; then
    echo "✓ $svg_file already exists and is valid"
    return 0
  fi
  
  echo "Downloading $filename from $url..."
  if curl -L -H "User-Agent: $UA" -o "$svg_file" "$url" 2>/dev/null && grep -q "<?xml\|<svg" "$svg_file" 2>/dev/null; then
    echo "✓ Downloaded $svg_file"
    return 0
  else
    echo "✗ Failed to download $filename"
    [ -f "$svg_file" ] && rm "$svg_file"
    return 1
  fi
}

# Download from Simple Icons (they provide SVG via API)
# Format: https://cdn.simpleicons.org/{icon_name}/{color}
# We'll use their direct SVG endpoint
download_simpleicon() {
  local filename=$1
  local icon_name=$2
  local svg_file="${filename}.svg"
  
  if [ -f "$svg_file" ] && grep -q "<?xml\|<svg" "$svg_file" 2>/dev/null; then
    echo "✓ $svg_file already exists and is valid"
    return 0
  fi
  
  # Simple Icons provides SVGs at this endpoint
  local url="https://unpkg.com/simple-icons@v9/icons/${icon_name}.svg"
  echo "Downloading $filename from Simple Icons..."
  
  if curl -L -H "User-Agent: $UA" -o "$svg_file" "$url" 2>/dev/null && grep -q "<svg" "$svg_file" 2>/dev/null; then
    echo "✓ Downloaded $svg_file"
    return 0
  else
    echo "✗ Failed to download $filename"
    [ -f "$svg_file" ] && rm "$svg_file"
    return 1
  fi
}

# Try Simple Icons first (more reliable)
download_simpleicon "amazon-fresh" "amazon"
download_simpleicon "costco" "costco"
download_simpleicon "walmart" "walmart"
download_simpleicon "aldi" "aldi"
download_simpleicon "kroger" "kroger"
download_simpleicon "publix" "publix"
download_simpleicon "safeway" "safeway"
download_simpleicon "albertsons" "albertsons"
download_simpleicon "sams-club" "samsclub"
download_simpleicon "sprouts-farmers-market" "sprouts"
download_simpleicon "food-lion" "foodlion"
download_simpleicon "h-e-b" "heb"
download_simpleicon "wegmans" "wegmans"
download_simpleicon "market-basket" "marketbasket"

echo ""
echo "Checking which logos are still missing..."
missing=0
for store in amazon-fresh costco walmart aldi kroger publix safeway albertsons sams-club sprouts-farmers-market food-lion h-e-b wegmans market-basket; do
  if [ ! -f "${store}.svg" ] || ! grep -q "<svg" "${store}.svg" 2>/dev/null; then
    echo "⚠ Missing: ${store}.svg"
    missing=$((missing + 1))
  fi
done

if [ $missing -eq 0 ]; then
  echo "✓ All logos downloaded successfully!"
else
  echo "⚠ $missing logos still need to be downloaded manually"
fi

