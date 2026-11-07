import fs from 'fs';

const buf = fs.readFileSync('Tanishq weds Shivangee.pdf');
const str = buf.toString('latin1');

// Look for font descriptor and font file
const fontIdx = str.indexOf('CandlescriptDemoVersion');
console.log('Found Candlescript at:', fontIdx);
if (fontIdx !== -1) {
  console.log(str.slice(fontIdx - 100, fontIdx + 300));
}

