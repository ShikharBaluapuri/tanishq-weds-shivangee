import fs from 'fs';

['1.svg', '2.svg'].forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  console.log('=== ' + file + ' ===');
  console.log('Size:', content.length);
  const vb = content.match(/viewBox=["']([^"']+)["']/);
  const w = content.match(/width=["']([^"']+)["']/);
  const h = content.match(/height=["']([^"']+)["']/);
  console.log('viewBox:', vb ? vb[1] : 'none');
  console.log('width:', w ? w[1] : 'none', 'height:', h ? h[1] : 'none');
  const imgCount = (content.match(/<image/g) || []).length;
  console.log('image tags:', imgCount);
  const textCount = (content.match(/<text/g) || []).length;
  console.log('text tags:', textCount);
  const pathCount = (content.match(/<path/g) || []).length;
  console.log('path tags:', pathCount);
  console.log('First 400 chars:', content.slice(0, 400));
});
