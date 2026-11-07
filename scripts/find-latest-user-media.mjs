import fs from 'fs';
import readline from 'readline';

const stream = fs.createReadStream('C:/Users/Shikhar/.gemini/antigravity/brain/82dafc91-1507-4db3-8a02-cdb635762c6a/.system_generated/logs/transcript_full.jsonl');
const rl = readline.createInterface({ input: stream, crlfDelay: Infinity });

let lastUserMedia = [];
rl.on('line', (line) => {
  try {
    const p = JSON.parse(line);
    if ((p.source === 'USER_EXPLICIT' || p.type === 'USER_INPUT') && p.media && p.media.length > 0) {
      lastUserMedia = { step: p.step_index, media: p.media };
    }
  } catch (e) {}
});

rl.on('close', () => {
  console.log('Last user media step:', lastUserMedia.step);
  console.log(JSON.stringify(lastUserMedia.media, null, 2));
});

