import fs from 'fs';

const buf = fs.readFileSync('Tanishq weds Shivangee.pdf');
const str = buf.toString('latin1');

// Look for occurrences of font references like /F1, /F2, etc. and the text streams
console.log('Candlescript occurrences:', (str.match(/Candlescript/g) || []).length);
console.log('ScriptMTBold occurrences:', (str.match(/ScriptMTBold/g) || []).length);

