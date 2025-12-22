#!/bin/bash
# Download store logos from Wikimedia Commons

cd "$(dirname "$0")/public/store-icons"

# Set user agent to avoid blocking
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"

# Download each logo
download_logo() {
  local filename=$1
  local url=$2
  local svg_file="${filename}.svg"
  
  if [ -f "$svg_file" ]; then
    echo "✓ $svg_file already exists"
    return 0
  fi
  
  echo "Downloading $filename..."
  if curl -L -H "User-Agent: $UA" -o "$svg_file" "$url" 2>/dev/null; then
    echo "✓ Downloaded $svg_file"
    return 0
  else
    echo "✗ Failed to download $filename"
    return 1
  fi
}

# Download all logos
download_logo "amazon-fresh" "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
download_logo "costco" "https://upload.wikimedia.org/wikipedia/commons/5/59/Costco_Wholesale_logo_2010-10-26.svg"
download_logo "walmart" "https://upload.wikimedia.org/wikipedia/commons/c/ca/Walmart_logo.svg"
download_logo "aldi" "https://upload.wikimedia.org/wikipedia/commons/3/3a/Aldi_Nord_logo.svg"
download_logo "kroger" "https://upload.wikimedia.org/wikipedia/commons/7/7a/Kroger_logo.svg"
download_logo "publix" "https://upload.wikimedia.org/wikipedia/commons/7/7a/Publix_logo.svg"
download_logo "safeway" "https://upload.wikimedia.org/wikipedia/commons/4/4a/Safeway_logo.svg"
download_logo "albertsons" "https://upload.wikimedia.org/wikipedia/commons/4/4a/Albertsons_logo.svg"
download_logo "sams-club" "https://upload.wikimedia.org/wikipedia/commons/5/5a/Sam%27s_Club_logo.svg"
download_logo "sprouts-farmers-market" "https://upload.wikimedia.org/wikipedia/commons/8/8a/Sprouts_Farmers_Market_logo.svg"
download_logo "food-lion" "https://upload.wikimedia.org/wikipedia/commons/f/f4/Food_Lion_logo.svg"
download_logo "h-e-b" "https://upload.wikimedia.org/wikipedia/commons/4/41/HEB_logo.svg"
download_logo "wegmans" "https://upload.wikimedia.org/wikipedia/commons/4/4a/Wegmans_logo.svg"
download_logo "market-basket" "https://upload.wikimedia.org/wikipedia/commons/4/4a/Market_Basket_logo.svg"

echo "Done!"
