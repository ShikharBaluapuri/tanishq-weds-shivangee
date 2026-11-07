import { spawn } from 'child_process';
import fs from 'fs';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const port = 9230;

const chrome = spawn(CHROME_PATH, [
  '--headless=new',
  '--disable-gpu',
  '--remote-debugging-port=' + port,
  'about:blank'
]);

setTimeout(async () => {
  try {
    const res = await fetch(`http://127.0.0.1:${port}/json/new`, { method: 'PUT' });
    const data = await res.json();
    const ws = new globalThis.WebSocket(data.webSocketDebuggerUrl);
    await new Promise((r) => ws.addEventListener('open', r));

    let id = 1;
    function send(method, params = {}) {
      return new Promise((resolve) => {
        const curId = id++;
        const h = (e) => {
          const p = JSON.parse(e.data);
          if (p.id === curId) {
            ws.removeEventListener('message', h);
            resolve(p.result);
          }
        };
        ws.addEventListener('message', h);
        ws.send(JSON.stringify({ id: curId, method, params }));
      });
    }

    await send('Page.enable');
    await send('Runtime.enable');

    // Read the source image as base64
    const srcBase64 = fs.readFileSync('public/artwork/ganesh-cover-art.png').toString('base64');
    const dataUri = `data:image/png;base64,${srcBase64}`;

    // Process image in canvas
    const result = await send('Runtime.evaluate', {
      expression: `(async () => {
        const img = new Image();
        img.src = "${dataUri}";
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
        });

        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;

        // Gold palette tones
        const goldR = 212; // #D4AF37
        const goldG = 175;
        const goldB = 55;

        const highlightR = 250; // #FDF0CD
        const highlightG = 235;
        const highlightB = 170;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          // Cream background is approx lum 235 - 245
          if (lum >= 232) {
            data[i + 3] = 0; // completely transparent background
          } else {
            // Invert darkness to alpha strength
            const darkness = (232 - lum) / 232; // 0 to 1
            // Smooth curve
            const alpha = Math.min(255, Math.round(Math.pow(darkness, 0.75) * 255));
            data[i + 3] = alpha;

            // Give lines a rich antique gold color with subtle specular highlight
            const t = darkness; // 1 = darkest core of stroke
            data[i] = Math.round(goldR * t + highlightR * (1 - t) * 0.3);
            data[i + 1] = Math.round(goldG * t + highlightG * (1 - t) * 0.3);
            data[i + 2] = Math.round(goldB * t + highlightB * (1 - t) * 0.3);
          }
        }

        ctx.putImageData(imgData, 0, 0);
        return canvas.toDataURL('image/png');
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    const dataUrl = result.result.value;
    const base64Data = dataUrl.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync('public/artwork/ganesh-gold-transparent.png', Buffer.from(base64Data, 'base64'));
    console.log('Successfully generated public/artwork/ganesh-gold-transparent.png!');
  } catch (err) {
    console.error('Error generating gold ganesh:', err);
  } finally {
    chrome.kill();
  }
}, 1000);

