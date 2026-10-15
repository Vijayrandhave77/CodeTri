import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const publicDir = path.resolve('public');
const appDir = path.resolve('app');
const componentsDir = path.resolve('components');

function getAllFiles(dirPath, arrayOfFiles) {
    if (!fs.existsSync(dirPath)) return arrayOfFiles || [];
    const files = fs.readdirSync(dirPath);
    arrayOfFiles = arrayOfFiles || [];
    files.forEach(function(file) {
        if (fs.statSync(path.join(dirPath, file)).isDirectory()) {
            arrayOfFiles = getAllFiles(path.join(dirPath, file), arrayOfFiles);
        } else {
            arrayOfFiles.push(path.join(dirPath, file));
        }
    });
    return arrayOfFiles;
}

const allPublicFiles = getAllFiles(publicDir);
const imageFiles = allPublicFiles.filter(file => /\.(png|jpe?g)$/i.test(file));
console.log(`Found ${imageFiles.length} original images in public/.`);

const convertedImages = [];

async function convert() {
    for (const file of imageFiles) {
        const parsed = path.parse(file);
        const webpPath = path.join(parsed.dir, `${parsed.name}.webp`);
        
        try {
            await sharp(file).webp({ quality: 80 }).toFile(webpPath);
            convertedImages.push({
                oldExt: parsed.ext.toLowerCase(),
                oldName: parsed.base,
                newName: `${parsed.name}.webp`,
                oldPath: file
            });
            console.log(`Converted: ${parsed.base} -> ${parsed.name}.webp`);
        } catch (error) {
            console.error(`Error converting ${file}:`, error);
        }
    }
}

function updateCode() {
    const searchDirs = [appDir, componentsDir, publicDir];
    let allSearchFiles = [];
    searchDirs.forEach(dir => {
        allSearchFiles = allSearchFiles.concat(getAllFiles(dir));
    });
    
    const textFiles = allSearchFiles.filter(file => 
        /\.(tsx|ts|jsx|js|css|json)$/i.test(file) && 
        !file.includes('node_modules') && 
        !file.includes('.next')
    );

    let updatedFilesCount = 0;

    for (const file of textFiles) {
        let content = fs.readFileSync(file, 'utf8');
        let originalContent = content;

        for (const img of convertedImages) {
            // Escape special chars in filename
            const escapedName = img.oldName.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
            const regex = new RegExp(escapedName, 'gi');
            content = content.replace(regex, img.newName);
        }

        if (content !== originalContent) {
            fs.writeFileSync(file, content, 'utf8');
            console.log(`Updated references in: ${file}`);
            updatedFilesCount++;
        }
    }
    console.log(`Updated references in ${updatedFilesCount} files.`);
}

function deleteOld() {
    for (const img of convertedImages) {
        try {
            fs.unlinkSync(img.oldPath);
        } catch (error) {
            console.error(`Error deleting ${img.oldPath}:`, error);
        }
    }
    console.log(`Deleted ${convertedImages.length} old images.`);
}

async function main() {
    console.log('Starting conversion...');
    await convert();
    console.log('Finished conversion. Updating code...');
    updateCode();
    console.log('Finished code updates. Deleting old images...');
    deleteOld();
    console.log('Complete!');
}

main().catch(console.error);
