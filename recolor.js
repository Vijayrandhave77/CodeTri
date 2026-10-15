const fs = require('fs');
const path = require('path');

const dirs = ['components', 'app'];

function walkSync(dir, callback) {
    const files = fs.readdirSync(dir);
    files.forEach((file) => {
        var filepath = path.join(dir, file);
        const stats = fs.statSync(filepath);
        if (stats.isDirectory() && file !== 'node_modules' && file !== '.next') {
            walkSync(filepath, callback);
        } else if (stats.isFile() && (filepath.endsWith('.tsx') || filepath.endsWith('.css') || filepath.endsWith('.ts') || filepath.endsWith('.jsx'))) {
            callback(filepath);
        }
    });
}

// Map of Off-Brand Colors -> Official Logo Colors
const colorMap = {
    // Deep Blue
    '#033a69': '#064268',
    '#033A69': '#064268',
    'rgba(3,58,105': 'rgba(6,66,104',
    'rgba(3, 58, 105': 'rgba(6, 66, 104',

    // Light Blue (Replace murky light blue with the bright logo blue)
    '#b0e0e9': '#4DB7FF',
    '#B0E0E9': '#4DB7FF',
    'rgba(176, 224, 233': 'rgba(77, 183, 255',

    // Remove purples from the 3D visual, use standard accent
    'bg-purple-50/50': 'bg-[#4DB7FF]/10',
    'border-purple-100/60': 'border-[#4DB7FF]/20',
    'bg-purple-200/50': 'bg-[#064268]/20',
    'bg-purple-100': 'bg-[#064268]/30',

    // Ensure CSS Variables match exactly
    '--primary-color: #033a69;': '--primary-color: #064268;',
    '--secondary-color: #b0e0e9;': '--secondary-color: #4DB7FF;',
};

let filesChanged = 0;

dirs.forEach(dir => {
    walkSync(dir, (filepath) => {
        let content = fs.readFileSync(filepath, 'utf8');
        let original = content;

        for (const [oldColor, newColor] of Object.entries(colorMap)) {
            if (content.includes(oldColor)) {
                content = content.split(oldColor).join(newColor);
            }
        }

        if (content !== original) {
            fs.writeFileSync(filepath, content, 'utf8');
            console.log('Updated colors in: ' + filepath);
            filesChanged++;
        }
    });
});

console.log(`\n🎉 Theme standardisation complete. Modified ${filesChanged} files.`);
