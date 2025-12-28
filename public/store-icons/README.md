I # Store Icons Directory

This directory contains the PNG icon files for all compatible grocery stores.

## Required Icon Files

Place PNG files with transparent backgrounds in this directory with the following filenames:

- `amazon-fresh.png`
- `costco.png`
- `walmart.png`
- `aldi.png`
- `kroger.png`
- `publix.png`
- `safeway.png`
- `albertsons.png`
- `sams-club.png`
- `sprouts-farmers-market.png`
- `food-lion.png`
- `h-e-b.png`
- `wegmans.png`
- `market-basket.png`

## Automatic Resizing

After you add your PNG icon files to this directory, run the resize script to automatically resize them to 40px height (maintaining aspect ratio):

```bash
npm run resize-icons
```

Or directly:

```bash
node resize-icons.js
```

The script will:
- ✅ Resize all PNG files to 40px height (maintaining aspect ratio)
- ✅ Preserve transparency
- ✅ Optimize the images
- ✅ Skip files that are already the correct size

## Icon Requirements

- **Format**: PNG with transparent background
- **Size**: Will be automatically resized to 40px height
- **Aspect Ratio**: Maintained automatically
- **Quality**: Optimized for web use

## Notes

- The app will try to load PNG files first, then fall back to SVG files if PNGs are not available
- If an icon file is missing, the store name will be displayed as text instead

