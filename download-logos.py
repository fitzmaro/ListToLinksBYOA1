#!/usr/bin/env python3
"""
Download store logos from various sources
"""
import os
import requests
from pathlib import Path
from urllib.parse import urlparse

# Store logo sources with multiple fallback URLs
STORE_LOGOS = {
    'amazon-fresh': [
        'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
        'https://www.amazon.com/favicon.ico'
    ],
    'costco': [
        'https://upload.wikimedia.org/wikipedia/commons/5/59/Costco_Wholesale_logo_2010-10-26.svg',
        'https://www.costco.com/favicon.ico'
    ],
    'walmart': [
        'https://upload.wikimedia.org/wikipedia/commons/c/ca/Walmart_logo.svg',
        'https://www.walmart.com/favicon.ico'
    ],
    'aldi': [
        'https://upload.wikimedia.org/wikipedia/commons/3/3a/Aldi_Nord_logo.svg',
        'https://www.aldi.us/favicon.ico'
    ],
    'kroger': [
        'https://upload.wikimedia.org/wikipedia/commons/7/7a/Kroger_logo.svg',
        'https://www.kroger.com/favicon.ico'
    ],
    'publix': [
        'https://upload.wikimedia.org/wikipedia/commons/7/7a/Publix_logo.svg',
        'https://www.publix.com/favicon.ico'
    ],
    'safeway': [
        'https://upload.wikimedia.org/wikipedia/commons/4/4a/Safeway_logo.svg',
        'https://www.safeway.com/favicon.ico'
    ],
    'albertsons': [
        'https://upload.wikimedia.org/wikipedia/commons/4/4a/Albertsons_logo.svg',
        'https://www.albertsons.com/favicon.ico'
    ],
    'sams-club': [
        'https://upload.wikimedia.org/wikipedia/commons/5/5a/Sam%27s_Club_logo.svg',
        'https://www.samsclub.com/favicon.ico'
    ],
    'sprouts-farmers-market': [
        'https://upload.wikimedia.org/wikipedia/commons/8/8a/Sprouts_Farmers_Market_logo.svg',
        'https://www.sprouts.com/favicon.ico'
    ],
    'food-lion': [
        'https://upload.wikimedia.org/wikipedia/commons/f/f4/Food_Lion_logo.svg',
        'https://www.foodlion.com/favicon.ico'
    ],
    'h-e-b': [
        'https://upload.wikimedia.org/wikipedia/commons/4/41/HEB_logo.svg',
        'https://www.heb.com/favicon.ico'
    ],
    'wegmans': [
        'https://upload.wikimedia.org/wikipedia/commons/4/4a/Wegmans_logo.svg',
        'https://www.wegmans.com/favicon.ico'
    ],
    'market-basket': [
        'https://upload.wikimedia.org/wikipedia/commons/4/4a/Market_Basket_logo.svg',
        'https://www.marketbasket.com/favicon.ico'
    ]
}

def download_file(url, filepath, headers=None):
    """Download a file from URL"""
    try:
        if headers is None:
            headers = {
                'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
            }
        
        response = requests.get(url, headers=headers, timeout=10, allow_redirects=True)
        response.raise_for_status()
        
        # Save the file
        with open(filepath, 'wb') as f:
            f.write(response.content)
        
        return True
    except Exception as e:
        print(f"  Error: {e}")
        if os.path.exists(filepath):
            os.remove(filepath)
        return False

def convert_svg_to_png(svg_path, png_path):
    """Convert SVG to PNG using available tools"""
    try:
        # Try using rsvg-convert
        import subprocess
        result = subprocess.run(
            ['rsvg-convert', '-h', '40', svg_path, '-o', png_path],
            capture_output=True,
            timeout=10
        )
        if result.returncode == 0:
            return True
    except:
        pass
    
    try:
        # Try using ImageMagick
        import subprocess
        result = subprocess.run(
            ['convert', '-background', 'none', '-resize', 'x40', svg_path, png_path],
            capture_output=True,
            timeout=10
        )
        if result.returncode == 0:
            return True
    except:
        pass
    
    # If conversion fails, we'll need to handle SVG differently
    return False

def main():
    script_dir = Path(__file__).parent
    icons_dir = script_dir / 'public' / 'store-icons'
    icons_dir.mkdir(parents=True, exist_ok=True)
    
    headers = {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
    
    for filename, urls in STORE_LOGOS.items():
        png_path = icons_dir / f'{filename}.png'
        
        # Skip if already exists
        if png_path.exists():
            print(f'✓ {filename}.png already exists')
            continue
        
        downloaded = False
        for url in urls:
            print(f'Downloading {filename} from {url}...')
            
            # Download to temp file first
            temp_path = icons_dir / f'{filename}.temp'
            
            if download_file(url, temp_path, headers):
                # Check if it's SVG
                if url.endswith('.svg') or 'svg' in requests.head(url, headers=headers, allow_redirects=True).headers.get('content-type', ''):
                    # Try to convert SVG to PNG
                    if convert_svg_to_png(temp_path, png_path):
                        os.remove(temp_path)
                        print(f'✓ Downloaded and converted {filename}.png')
                        downloaded = True
                        break
                    else:
                        # If conversion fails, rename SVG (browsers can display SVG)
                        os.rename(temp_path, icons_dir / f'{filename}.svg')
                        print(f'⚠ Downloaded {filename}.svg (PNG conversion failed)')
                        downloaded = True
                        break
                else:
                    # It's already an image, just rename
                    os.rename(temp_path, png_path)
                    print(f'✓ Downloaded {filename}.png')
                    downloaded = True
                    break
        
        if not downloaded:
            print(f'⚠ Could not download {filename}.png from any source')

if __name__ == '__main__':
    main()

