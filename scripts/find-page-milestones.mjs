import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const PORT = 9250;
const ARTIFACTS_DIR = 'C:\\Users\\Shikhar\\.gemini\\antigravity\\brain\\82dafc91-1507-4db3-8a02-cdb635762c6a';

const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless=new',
  '--remote-debugging-port=' + PORT,
  'about:blank'
]);

setTimeout(async () => {
  const res = await fetch(`http://127.0.0.1:${PORT}/json/new`, { method: 'PUT' });
  const data = await res.json();
  const ws = new globalThis.WebSocket(data.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 1;
  function send(m, p = {}) {
    return new Promise((resolve) => {
      const curId = id++;
      const h = (e) => {
        const d = JSON.parse(e.data);
        if (d.id === curId) {
          ws.removeEventListener('message', h);
          resolve(d.result);
        }
      };
      ws.addEventListener('message', h);
      ws.send(JSON.stringify({ id: curId, method: m, params: p }));
    });
  }
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/?mode=cinematic&opened=true' });
  await new Promise((r) => setTimeout(r, 2000));

  async function capture(filename) {
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    const outPath = path.join(ARTIFACTS_DIR, filename);
    fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
    console.log(`Saved screenshot: ${filename}`);
  }

  // Test scan from 0.74 to 0.98 in steps of 0.015
  for (let p = 0.74; p <= 0.985; p += 0.015) {
    const pVal = p.toFixed(3);
    await send('Runtime.evaluate', {
      expression: `(() => {
        const maxScroll = document.body.scrollHeight - window.innerHeight;
        window.scrollTo({ top: ${pVal} * maxScroll, behavior: 'instant' });
      })()`
    });
    await new Promise((r) => setTimeout(r, 350));

    const check = await send('Runtime.evaluate', {
      expression: `(() => {
        // Find visible text inside book
        const book = document.querySelector('div[style*="perspective"]');
        if (!book) return { p: ${pVal}, text: 'no book' };
        
        // Find all headings
        const h3s = Array.from(book.querySelectorAll('h3')).map(h => h.innerText);
        const spans = Array.from(book.querySelectorAll('span')).map(s => s.innerText);
        
        // Check rotateY on layers
        const layers = Array.from(book.querySelectorAll('div[style*="rotateY"]')).map(l => ({
          rot: l.style.transform,
          z: window.getComputedStyle(l).zIndex
        }));
        
        return { p: ${pVal}, h3s, layersCount: layers.length, layers };
      })()`,
      returnByValue: true
    });

    console.log(`\nProgress ${pVal}:`, JSON.stringify(check.result.value.layers));
  }

  chrome.kill();
}, 1000);

