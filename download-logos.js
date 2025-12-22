// Script to download store logos
import https from 'https';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Store logo sources - using Simple Icons and other reliable sources
const storeLogos = {
  'amazon-fresh': [
    'https://cdn.simpleicons.org/amazon/FF9900',
    'https://logos-world.net/wp-content/uploads/2020/04/Amazon-Logo.png'
  ],
  'costco': [
    'https://cdn.simpleicons.org/costco/E31837',
    'https://logos-world.net/wp-content/uploads/2020/04/Costco-Logo.png'
  ],
  'walmart': [
    'https://cdn.simpleicons.org/walmart/0071CE',
    'https://logos-world.net/wp-content/uploads/2020/04/Walmart-Logo.png'
  ],
  'aldi': [
    'https://cdn.simpleicons.org/aldi/02ACE3',
    'https://logos-world.net/wp-content/uploads/2020/04/ALDI-Logo.png'
  ],
  'kroger': [
    'https://logos-world.net/wp-content/uploads/2020/04/Kroger-Logo.png',
    'https://cdn.simpleicons.org/kroger/0D4FA2'
  ],
  'publix': [
    'https://logos-world.net/wp-content/uploads/2020/04/Publix-Logo.png'
  ],
  'safeway': [
    'https://logos-world.net/wp-content/uploads/2020/04/Safeway-Logo.png',
    'https://cdn.simpleicons.org/safeway/ED1C24'
  ],
  'albertsons': [
    'https://logos-world.net/wp-content/uploads/2020/04/Albertsons-Logo.png'
  ],
  'sams-club': [
    'https://cdn.simpleicons.org/samsclub/0073CF',
    'https://logos-world.net/wp-content/uploads/2020/04/Sams-Club-Logo.png'
  ],
  'sprouts-farmers-market': [
    'https://logos-world.net/wp-content/uploads/2020/04/Sprouts-Farmers-Market-Logo.png'
  ],
  'food-lion': [
    'https://logos-world.net/wp-content/uploads/2020/04/Food-Lion-Logo.png'
  ],
  'h-e-b': [
    'https://logos-world.net/wp-content/uploads/2020/04/HEB-Logo.png'
  ],
  'wegmans': [
    'https://logos-world.net/wp-content/uploads/2020/04/Wegmans-Logo.png'
  ],
  'market-basket': [
    'https://logos-world.net/wp-content/uploads/2020/04/Market-Basket-Logo.png'
  ]
};

function downloadFile(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const file = fs.createWriteStream(filepath);
    
    protocol.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        // Handle redirect
        return downloadFile(response.headers.location, filepath).then(resolve).catch(reject);
      }
      
      if (response.statusCode !== 200) {
        file.close();
        if (fs.existsSync(filepath)) {
          fs.unlinkSync(filepath);
        }
        reject(new Error(`Failed to download: ${response.statusCode}`));
        return;
      }
      
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      file.close();
      if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath);
      }
      reject(err);
    });
  });
}

async function downloadLogos() {
  const iconsDir = path.join(__dirname, 'public', 'store-icons');
  
  if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir, { recursive: true });
  }
  
  for (const [filename, urls] of Object.entries(storeLogos)) {
    const filepath = path.join(iconsDir, `${filename}.png`);
    
    // Skip if file already exists
    if (fs.existsSync(filepath)) {
      console.log(`✓ ${filename}.png already exists`);
      continue;
    }
    
    let downloaded = false;
    for (const url of urls) {
      try {
        console.log(`Downloading ${filename} from ${url}...`);
        await downloadFile(url, filepath);
        console.log(`✓ Downloaded ${filename}.png`);
        downloaded = true;
        break;
      } catch (error) {
        console.log(`✗ Failed to download ${filename} from ${url}: ${error.message}`);
        continue;
      }
    }
    
    if (!downloaded) {
      console.log(`⚠ Could not download ${filename}.png from any source`);
    }
  }
}

downloadLogos().catch(console.error);
