import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const images = [
  {
    url: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000',
    filename: 'faq-bg.webp'
  },
  {
    url: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg',
    filename: 'service-pexels.webp'
  },
  {
    url: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80',
    filename: 'cta-bg.webp'
  },
  {
    url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2000',
    filename: 'main-bg.webp'
  }
];

const targetDir = path.resolve('public', 'img', 'external');

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

async function downloadAndConvert() {
  for (const img of images) {
    try {
      console.log(`Downloading ${img.url}...`);
      const response = await fetch(img.url);
      if (!response.ok) throw new Error(`Failed to fetch: ${response.statusText}`);
      
      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      
      const outputPath = path.join(targetDir, img.filename);
      await sharp(buffer)
        .webp({ quality: 80 })
        .toFile(outputPath);
      
      console.log(`Saved to ${outputPath}`);
    } catch (err) {
      console.error(`Error processing ${img.url}:`, err);
    }
  }
}

downloadAndConvert().then(() => console.log('All downloads & conversions complete.'));
