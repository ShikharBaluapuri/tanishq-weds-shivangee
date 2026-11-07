import fs from 'fs';

const buf = fs.readFileSync('Tanishq weds Shivangee.pdf');
const str = buf.toString('latin1');

const baseFontMatches = str.match(/\/BaseFont\s*\/([^\s/>]+)/g);
console.log('BaseFonts:', baseFontMatches ? [...new Set(baseFontMatches)] : 'none');

const fontNames = str.match(/\/FontName\s*\/([^\s/>]+)/g);
console.log('FontNames:', fontNames ? [...new Set(fontNames)] : 'none');

const fontTypes = str.match(/\/Subtype\s*\/([^\s/>]+)/g);
console.log('Subtypes:', fontTypes ? [...new Set(fontTypes)] : 'none');

