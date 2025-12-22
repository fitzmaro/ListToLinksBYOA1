// Download store logos from Brandfetch
import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const iconsDir = path.join(__dirname, 'public', 'store-icons');

// Store domains for Brandfetch
// Brandfetch uses domain names to fetch logos
const storeDomains = {
  'amazon-fresh': 'amazon.com',
  'costco': 'costco.com',
  'walmart': 'walmart.com',
  'aldi': 'aldi.us',
  'kroger': 'kroger.com',
  'publix': 'publix.com',
  'safeway': 'safeway.com',
  'albertsons': 'albertsons.com',
  'sams-club': 'samsclub.com',
  'sprouts-farmers-market': 'sprouts.com',
  'food-lion': 'foodlion.com',
  'h-e-b': 'heb.com',
  'wegmans': 'wegmans.com',
  'market-basket': 'marketbasket.com'
};

// Try without Client ID first (some CDNs allow this)
// If that doesn't work, we'll need a Client ID
const BRANDFETCH_BASE = 'https://cdn.brandfetch.io';

function downloadFile(url, filepath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath);
    
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
      }
    }, (response) => {
      // Handle redirects
      if (response.statusCode === 301 || response.statusCode === 302) {
        file.close();
        fs.unlinkSync(filepath);
        return downloadFile(response.headers.location, filepath).then(resolve).catch(reject);
      }
      
      if (response.statusCode !== 200) {
        file.close();
        if (fs.existsSync(filepath)) {
          fs.unlinkSync(filepath);
        }
        reject(new Error(`HTTP ${response.statusCode}`));
        return;
      }
      
      // Check content type
      const contentType = response.headers['content-type'] || '';
      if (!contentType.includes('image') && !contentType.includes('svg')) {
        file.close();
        if (fs.existsSync(filepath)) {
          fs.unlinkSync(filepath);
        }
        reject(new Error(`Not an image: ${contentType}`));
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

async function downloadLogo(filename, domain) {
  const filepath = path.join(iconsDir, `${filename}.png`);
  
  // Skip if already exists and is valid
  if (fs.existsSync(filepath)) {
    try {
      const stats = fs.statSync(filepath);
      if (stats.size > 100) { // Basic check - valid images are usually > 100 bytes
        console.log(`✓ ${filename}.png already exists`);
        return true;
      }
    } catch {}
  }
  
  // Try different Brandfetch URL formats
  const urls = [
    // Try with size parameters (40px height)
    `${BRANDFETCH_BASE}/${domain}/w/auto/h/40`,
    `${BRANDFETCH_BASE}/${domain}?w=auto&h=40`,
    // Try without size parameters
    `${BRANDFETCH_BASE}/${domain}`,
    // Try with logo endpoint
    `${BRANDFETCH_BASE}/${domain}/logo`,
  ];
  
  for (const url of urls) {
    try {
      console.log(`  Trying: ${url}...`);
      await downloadFile(url, filepath);
      
      // Verify it's a valid image
      const stats = fs.statSync(filepath);
      if (stats.size < 100) {
        // Too small, probably an error page
        fs.unlinkSync(filepath);
        continue;
      }
      
      console.log(`✓ Downloaded ${filename}.png (${stats.size} bytes)`);
      return true;
    } catch (error) {
      if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath);
      }
      // Continue to next URL
      continue;
    }
  }
  
  console.log(`✗ Failed to download ${filename}.png from Brandfetch`);
  return false;
}

async function main() {
  if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir, { recursive: true });
  }
  
  console.log('Downloading store logos from Brandfetch...\n');
  console.log('Note: Brandfetch may require a Client ID for some requests.');
  console.log('If downloads fail, you may need to:');
  console.log('1. Sign up at https://brandfetch.com/developers/logo-api');
  console.log('2. Get a free Client ID');
  console.log('3. Update this script with your Client ID\n');
  console.log('='.repeat(60) + '\n');
  
  let successCount = 0;
  let failCount = 0;
  
  for (const [filename, domain] of Object.entries(storeDomains)) {
    console.log(`Downloading ${filename} (${domain})...`);
    const success = await downloadLogo(filename, domain);
    if (success) {
      successCount++;
    } else {
      failCount++;
    }
    console.log('');
  }
  
  console.log('='.repeat(60));
  console.log('Download Summary:');
  console.log(`  ✓ Success: ${successCount}`);
  console.log(`  ✗ Failed: ${failCount}`);
  console.log(`  Total: ${Object.keys(storeDomains).length}`);
  console.log('='.repeat(60));
  
  if (failCount > 0) {
    console.log('\nSome downloads failed. This might be because:');
    console.log('- Brandfetch requires a Client ID (free signup required)');
    console.log('- Network issues');
    console.log('- Domain names might need adjustment');
    console.log('\nYou can manually download logos from:');
    console.log('https://brandfetch.com/');
  }
}

main().catch(console.error);

