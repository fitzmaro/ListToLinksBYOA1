// Script to resize all PNG store icons to 40px height
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const iconsDir = path.join(__dirname, 'public', 'store-icons');
const TARGET_HEIGHT = 40;

async function resizeIcon(filepath) {
  try {
    const filename = path.basename(filepath);
    const stats = await fs.promises.stat(filepath);
    
    // Get image metadata
    const metadata = await sharp(filepath).metadata();
    
    // Check if already the right size
    if (metadata.height === TARGET_HEIGHT) {
      console.log(`✓ ${filename} is already ${TARGET_HEIGHT}px height`);
      return true;
    }
    
    // Resize to 40px height, maintaining aspect ratio
    // Preserve transparency and optimize
    await sharp(filepath)
      .resize(null, TARGET_HEIGHT, {
        fit: 'inside',
        withoutEnlargement: false
      })
      .png({
        quality: 100,
        compressionLevel: 9,
        adaptiveFiltering: true
      })
      .toFile(filepath + '.tmp');
    
    // Replace original with resized version
    await fs.promises.rename(filepath + '.tmp', filepath);
    
    const newMetadata = await sharp(filepath).metadata();
    console.log(`✓ Resized ${filename}: ${metadata.width}x${metadata.height} → ${newMetadata.width}x${newMetadata.height}`);
    return true;
  } catch (error) {
    console.error(`✗ Error processing ${path.basename(filepath)}: ${error.message}`);
    // Clean up temp file if it exists
    try {
      if (fs.existsSync(filepath + '.tmp')) {
        await fs.promises.unlink(filepath + '.tmp');
      }
    } catch {}
    return false;
  }
}

async function main() {
  if (!fs.existsSync(iconsDir)) {
    console.error(`Error: Icons directory not found: ${iconsDir}`);
    process.exit(1);
  }
  
  console.log(`Resizing PNG icons in: ${iconsDir}`);
  console.log(`Target height: ${TARGET_HEIGHT}px\n`);
  
  // Find all PNG files
  const files = await fs.promises.readdir(iconsDir);
  const pngFiles = files
    .filter(file => file.toLowerCase().endsWith('.png'))
    .map(file => path.join(iconsDir, file));
  
  if (pngFiles.length === 0) {
    console.log('No PNG files found in the store-icons directory.');
    console.log('Please add your PNG icon files to:', iconsDir);
    return;
  }
  
  console.log(`Found ${pngFiles.length} PNG file(s) to process:\n`);
  
  let successCount = 0;
  let skipCount = 0;
  let errorCount = 0;
  
  for (const filepath of pngFiles) {
    try {
      const metadata = await sharp(filepath).metadata();
      if (metadata.height === TARGET_HEIGHT) {
        console.log(`✓ ${path.basename(filepath)} is already ${TARGET_HEIGHT}px height`);
        skipCount++;
      } else {
        const success = await resizeIcon(filepath);
        if (success) {
          successCount++;
        } else {
          errorCount++;
        }
      }
    } catch (error) {
      console.error(`✗ ${path.basename(filepath)}: ${error.message}`);
      errorCount++;
    }
  }
  
  console.log('\n' + '='.repeat(50));
  console.log('Resize Summary:');
  console.log(`  ✓ Resized: ${successCount}`);
  console.log(`  ⊘ Already correct size: ${skipCount}`);
  console.log(`  ✗ Errors: ${errorCount}`);
  console.log(`  Total: ${pngFiles.length}`);
  console.log('='.repeat(50));
}

main().catch(console.error);

