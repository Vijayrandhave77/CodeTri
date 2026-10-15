const fs = require('fs');
const path = require('path');

const filesToPatch = [
  path.join(__dirname, '..', 'node_modules', 'jodit', 'es2021', 'jodit.min.css'),
  path.join(__dirname, '..', 'node_modules', 'jodit', 'build', 'jodit.min.css'),
  path.join(__dirname, '..', 'node_modules', 'jodit', 'esm', 'jodit.min.css')
];

filesToPatch.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    if (content.includes('::highlight(jodit-search-result)')) {
      content = content.replace(/::highlight\(jodit-search-result\)/g, '.jodit-search-result-highlight-dummy');
      fs.writeFileSync(file, content);
      console.log(`Patched ${file} successfully.`);
    }
  }
});
