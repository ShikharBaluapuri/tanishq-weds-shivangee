import fs from 'fs';
import path from 'path';

function findFiles(dir, exts) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const full = path.join(dir, file);
    try {
      const stat = fs.statSync(full);
      if (stat.isDirectory()) {
        if (!file.includes('node_modules') && !file.includes('.git')) {
          results = results.concat(findFiles(full, exts));
        }
      } else {
        if (exts.includes(path.extname(file).toLowerCase())) {
          results.push({ path: full, size: stat.size, mtime: stat.mtime });
        }
      }
    } catch (e) {}
  }
  return results;
}

const files = findFiles('C:\\Users\\Shikhar\\.gemini\\antigravity\\brain\\82dafc91-1507-4db3-8a02-cdb635762c6a', ['.png', '.jpg', '.jpeg', '.svg']);
console.log('Total files in brain:', files.length);
files.sort((a, b) => b.mtime - a.mtime);
files.slice(0, 15).forEach(f => console.log(path.basename(f.path), f.size, f.mtime));

