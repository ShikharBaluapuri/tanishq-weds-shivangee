import fs from 'fs';

const content = fs.readFileSync('Untitled design.svg', 'utf8');
const match = content.match(/xlink:href="data:image\/jpeg;base64,([^"]+)"/);
if (match) {
  const buffer = Buffer.from(match[1], 'base64');
  fs.writeFileSync('public/artwork/untitled-design-base.jpg', buffer);
  console.log('Extracted untitled-design-base.jpg, bytes:', buffer.length);
} else {
  console.log('No base64 match found');
}

