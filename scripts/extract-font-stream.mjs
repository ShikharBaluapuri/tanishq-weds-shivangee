import fs from 'fs';

const buf = fs.readFileSync('Tanishq weds Shivangee.pdf');
const str = buf.toString('latin1');

const obj44Idx = str.indexOf('44 0 obj');
console.log('Object 44 at:', obj44Idx);
if (obj44Idx !== -1) {
  const desc = str.slice(obj44Idx, obj44Idx + 500);
  console.log(desc);
  const ffMatch = desc.match(/\/FontFile\d?\s+(\d+)\s+(\d+)\s+R/);
  console.log('FontFile match:', ffMatch);
  if (ffMatch) {
    const streamObjNum = ffMatch[1];
    const streamObjHeader = `${streamObjNum} 0 obj`;
    const sIdx = str.indexOf(streamObjHeader);
    console.log('Stream obj at:', sIdx);
    const streamStart = str.indexOf('stream', sIdx) + 6;
    // stream might have \r\n or \n
    const actualStart = str[streamStart] === '\r' && str[streamStart+1] === '\n' ? streamStart + 2 : (str[streamStart] === '\n' ? streamStart + 1 : streamStart);
    const streamEnd = str.indexOf('endstream', actualStart);
    console.log('Stream length:', streamEnd - actualStart);
  }
}

