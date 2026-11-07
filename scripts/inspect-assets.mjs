import fs from 'fs';

const content = fs.readFileSync('Untitled design.svg', 'utf8');
console.log('Size:', content.length);
console.log('First 500 chars:');
console.log(content.slice(0, 500));
const viewBoxMatch = content.match(/viewBox=["']([^"']+)["']/);
console.log('viewBox:', viewBoxMatch ? viewBoxMatch[1] : 'none');
const widthMatch = content.match(/width=["']([^"']+)["']/);
console.log('width:', widthMatch ? widthMatch[1] : 'none');
const heightMatch = content.match(/height=["']([^"']+)["']/);
console.log('height:', heightMatch ? heightMatch[1] : 'none');
const images = content.match(/<image[^>]+>/g);
console.log('Image count:', images ? images.length : 0);
if (images) {
  images.forEach((img, i) => console.log('Image', i, img.slice(0, 120)));
}

