import fs from 'fs';

// Let's inspect Untitled design.svg
const svg = fs.readFileSync('Untitled design.svg', 'utf8');
console.log('SVG length:', svg.length);

// Check if there are paths in Untitled design.svg
const pathMatches = svg.match(/<path[^>]+>/g);
console.log('Paths count:', pathMatches ? pathMatches.length : 0);

