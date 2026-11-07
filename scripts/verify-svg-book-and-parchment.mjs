import http from 'http';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\Shikhar\\.gemini\\antigravity\\brain\\82dafc91-1507-4db3-8a02-cdb635762c6a';

async function waitForServer(url, timeout = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      await new Promise((resolve, reject) => {
        const req = http.get(url, (res) => {
          if (res.statusCode === 200) resolve();
          else reject(new Error('Status ' + res.statusCode));
        });
        req.on('error', reject);
        req.setTimeout(1500, () => { req.destroy(); });
      });
      return true;
    } catch {
      await new Promise((r) => { setTimeout(r, 400); });
    }
  }
  throw new Error(`Server ${url} did not become ready within ${timeout}ms`);
}

async function runVerification() {
  console.log('=== Starting SVG Book & Parchment Visual Verification ===');
  await waitForServer('http://127.0.0.1:3000/?mode=cinematic', 10000);
  console.log('✓ Preview server responsive on 127.0.0.1:3000');

  const port = 9227;
  const chromeProcess = spawn(CHROME_PATH, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--remote-debugging-port=' + port,
    '--window-size=390,844',
    'about:blank'
  ]);

  try {
    await waitForServer(`http://127.0.0.1:${port}/json/version`, 8000);
    const targetRes = await fetch(`http://127.0.0.1:${port}/json/new`, { method: 'PUT' });
    const targetData = await targetRes.json();
    const ws = new globalThis.WebSocket(targetData.webSocketDebuggerUrl);
    await new Promise((resolve) => { ws.addEventListener('open', resolve); });

    let msgId = 1;
    function sendCDP(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = msgId++;
        const message = JSON.stringify({ id, method, params });
        const handler = (event) => {
          try {
            const parsed = JSON.parse(event.data);
            if (parsed.id === id) {
              ws.removeEventListener('message', handler);
              if (parsed.error) reject(parsed.error);
              else resolve(parsed.result);
            }
          } catch (e) {
            reject(e);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(message);
      });
    }

    await sendCDP('Page.enable');
    await sendCDP('Runtime.enable');
    await sendCDP('DOM.enable');

    const devices = [
      {
        name: 'iphone',
        width: 390,
        height: 844,
        dpr: 2,
        milestones: [
          { id: 'v3_01_parchment_full', progress: 0.50, title: 'Fully Unrolled Parchment (Image 6 Hierarchy)' },
          { id: 'v3_02_ganesh_book_cover', progress: 0.73, title: 'Closed Ganesh Ji Hardcover' },
          { id: 'v3_03_day1_svg_page', progress: 0.80, title: 'Day 1 — Jashn (1.svg) Inside Book' },
          { id: 'v3_04_day1_flip_transition', progress: 0.85, title: 'Day 1 Page Turning in 3D' },
          { id: 'v3_05_day2_svg_page', progress: 0.91, title: 'Day 2 — Wedding (2.svg) Inside Book' },
          { id: 'v3_06_book_closing', progress: 0.96, title: 'Book Gracefully Closing in 3D' },
          { id: 'v3_07_final_welcome_cover', progress: 0.995, title: 'Final Welcome Keepsake Cover' }
        ]
      },
      {
        name: 'android',
        width: 412,
        height: 915,
        dpr: 2,
        milestones: [
          { id: 'v3_01_parchment_full', progress: 0.50, title: 'Android — Fully Unrolled Parchment' },
          { id: 'v3_03_day1_svg_page', progress: 0.80, title: 'Android — Day 1 (1.svg)' },
          { id: 'v3_05_day2_svg_page', progress: 0.91, title: 'Android — Day 2 (2.svg)' }
        ]
      },
      {
        name: 'desktop',
        width: 1440,
        height: 900,
        dpr: 1,
        milestones: [
          { id: 'v3_01_parchment_full', progress: 0.50, title: 'Desktop — Fully Unrolled Parchment' },
          { id: 'v3_03_day1_svg_page', progress: 0.80, title: 'Desktop — Day 1 (1.svg)' },
          { id: 'v3_05_day2_svg_page', progress: 0.91, title: 'Desktop — Day 2 (2.svg)' }
        ]
      }
    ];

    for (const dev of devices) {
      console.log(`\n--- Capturing Device: ${dev.name.toUpperCase()} (${dev.width}x${dev.height}) ---`);
      await sendCDP('Emulation.setDeviceMetricsOverride', {
        width: dev.width,
        height: dev.height,
        deviceScaleFactor: dev.dpr,
        mobile: dev.name !== 'desktop'
      });

      await sendCDP('Page.navigate', { url: 'http://127.0.0.1:3000/?mode=cinematic&opened=true' });
      await new Promise((r) => { setTimeout(r, 2000); });
      await sendCDP('Runtime.evaluate', {
        expression: `document.documentElement.style.scrollBehavior = 'auto'; document.body.style.scrollBehavior = 'auto';`
      });

      const metrics = await sendCDP('Runtime.evaluate', {
        expression: `(() => {
          const doc = document.documentElement;
          const body = document.body;
          const scrollHeight = Math.max(doc.scrollHeight, body.scrollHeight);
          const clientHeight = window.innerHeight;
          return { scrollHeight, clientHeight, maxScroll: scrollHeight - clientHeight };
        })()`,
        returnByValue: true
      });

      const maxScroll = metrics.result.value.maxScroll;
      console.log(`Runway Max Scroll for ${dev.name}: ${maxScroll}px`);

      for (const m of dev.milestones) {
        const targetScroll = Math.round(maxScroll * m.progress);
        await sendCDP('Runtime.evaluate', {
          expression: `window.scrollTo({ top: ${targetScroll}, behavior: 'instant' })`
        });
        await new Promise((r) => { setTimeout(r, 450); });

        const shot = await sendCDP('Page.captureScreenshot', { format: 'png' });
        const filename = `${dev.name}_${m.id}.png`;
        const filepath = path.join(ARTIFACT_DIR, filename);
        fs.writeFileSync(filepath, Buffer.from(shot.data, 'base64'));
        console.log(`✓ [${dev.name}] ${(m.progress * 100).toFixed(1)}% -> ${filename}: ${m.title}`);
      }
    }

    console.log('\n=== All Verification Screenshots Captured Successfully! ===');
    ws.close();
  } catch (err) {
    console.error('Verification Error:', err);
    throw err;
  } finally {
    try { chromeProcess.kill(); } catch {}
  }
}

runVerification().catch(() => process.exit(1));

