// Create simple SVG placeholder logos for stores
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const iconsDir = path.join(__dirname, 'public', 'store-icons');

// Store names and their display text
const stores = {
  'aldi': 'ALDI',
  'kroger': 'Kroger',
  'publix': 'Publix',
  'safeway': 'Safeway',
  'albertsons': 'Albertsons',
  'sams-club': "Sam's Club",
  'sprouts-farmers-market': 'Sprouts',
  'food-lion': 'Food Lion',
  'h-e-b': 'H-E-B',
  'wegmans': 'Wegmans',
  'market-basket': 'Market Basket'
};

function createSVGLogo(storeName, displayText) {
  // Create a simple SVG with the store name
  // Using a clean, modern design with transparent background
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="120" height="40" xmlns="http://www.w3.org/2000/svg">
  <rect width="120" height="40" fill="white" rx="4"/>
  <text x="60" y="25" font-family="Arial, sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#2d3748">${displayText}</text>
</svg>`;
}

// Create placeholder logos for missing stores
for (const [filename, displayText] of Object.entries(stores)) {
  const filepath = path.join(iconsDir, `${filename}.svg`);
  
  // Only create if file doesn't exist or is invalid
  if (!fs.existsSync(filepath) || !fs.readFileSync(filepath, 'utf8').includes('<svg')) {
    const svg = createSVGLogo(filename, displayText);
    fs.writeFileSync(filepath, svg);
    console.log(`✓ Created placeholder: ${filename}.svg`);
  } else {
    console.log(`✓ ${filename}.svg already exists`);
  }
}

console.log('\nAll placeholder logos created!');

