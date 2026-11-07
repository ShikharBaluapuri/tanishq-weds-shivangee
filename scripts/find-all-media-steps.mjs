import fs from 'fs';
import readline from 'readline';

const stream = fs.createReadStream('C:/Users/Shikhar/.gemini/antigravity/brain/82dafc91-1507-4db3-8a02-cdb635762c6a/.system_generated/logs/transcript_full.jsonl');
const rl = readline.createInterface({ input: stream, crlfDelay: Infinity });

rl.on('line', (line) => {
  try {
    const p = JSON.parse(line);
    if (p.media && p.media.length > 0) {
      console.log('Step:', p.step_index, 'source:', p.source, 'type:', p.type, 'media:', p.media.length);
      p.media.forEach(m => console.log('  mime:', m.mime_type, 'uri:', m.uri));
    }
  } catch (e) {}
});

