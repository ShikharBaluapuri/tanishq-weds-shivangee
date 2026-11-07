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

async function runTestSuite() {
  console.log('=== Starting Master Continuous Cinematic Verification Suite ===');
  await waitForServer('http://127.0.0.1:3000/?mode=cinematic', 10000);
  console.log('✓ Localhost preview server responsive on 127.0.0.1:3000');

  const port = 9226;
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
      { name: 'iphone', width: 390, height: 844, dpr: 3 },
      { name: 'android', width: 412, height: 915, dpr: 2.625 },
      { name: 'desktop', width: 1440, height: 900, dpr: 1 }
    ];

    const milestones = [
      { id: 'm1_opening', progress: 0.00, title: 'Opening Scene with Couple Vector Background' },
      { id: 'm2_tanishq_reveal', progress: 0.05, title: 'Tanishq Name Calligraphy Fading In' },
      { id: 'm3_ampersand_reveal', progress: 0.10, title: 'Antique Gold Ampersand Fading In' },
      { id: 'm4_shivangee_reveal', progress: 0.15, title: 'Shivangee Name Calligraphy Fading In' },
      { id: 'm5_names_held', progress: 0.20, title: 'Both Names Centered and Bold in Tangerine' },
      { id: 'm6_parchment_top_entry', progress: 0.27, title: 'Parchment Entering from TOP with Thick Rollers' },
      { id: 'm7_parchment_compact', progress: 0.31, title: 'Compact Parchment Settled in Center' },
      { id: 'm8_parchment_unrolling', progress: 0.40, title: 'Parchment Unrolling Top-Down, Stationary Text' },
      { id: 'm9_parchment_full', progress: 0.50, title: 'Fully Unrolled Royal Invitation' },
      { id: 'm10_countdown_morph', progress: 0.60, title: 'Countdown on Persistent SVG Background' },
      { id: 'm11_ganesh_book_cover', progress: 0.72, title: '3D Wedding Book with Ganesh Ji Initial Cover' },
      { id: 'm12_cover_open', progress: 0.78, title: 'Cover Opening Around Spine in 3D' },
      { id: 'm13_day1_jashn', progress: 0.83, title: 'Day 1 Jashn Itinerary Revealed' },
      { id: 'm14_day2_wedding', progress: 0.88, title: 'Page Turn in 3D to Day 2 The Wedding' },
      { id: 'm15_primary_venue', progress: 0.92, title: 'Page Turn in 3D to Primary Venue (Waterstone)' },
      { id: 'm16_secondary_venue', progress: 0.95, title: 'Page Turn in 3D to Secondary Venue (The Karan)' },
      { id: 'm17_book_closing', progress: 0.98, title: 'Book Closes Gracefully in 3D' },
      { id: 'm18_final_welcome', progress: 1.00, title: 'Final Welcome & One-Tap Concierge Dock' }
    ];

    for (const dev of devices) {
      console.log(`\n--- Testing Device Viewport: ${dev.name.toUpperCase()} (${dev.width}x${dev.height}) ---`);
      await sendCDP('Emulation.setDeviceMetricsOverride', {
        width: dev.width,
        height: dev.height,
        deviceScaleFactor: dev.dpr,
        mobile: dev.name !== 'desktop'
      });

      await sendCDP('Page.navigate', { url: 'http://127.0.0.1:3000/?mode=cinematic' });
      await new Promise((r) => { setTimeout(r, 2000); });
      await sendCDP('Runtime.evaluate', {
        expression: `document.documentElement.style.scrollBehavior = 'auto'; document.body.style.scrollBehavior = 'auto';`
      });

      // Determine total scroll height
      const runwayMetrics = await sendCDP('Runtime.evaluate', {
        expression: `(() => {
          const doc = document.documentElement;
          const body = document.body;
          const scrollHeight = Math.max(doc.scrollHeight, body.scrollHeight);
          const clientHeight = window.innerHeight;
          return { scrollHeight, clientHeight, maxScroll: scrollHeight - clientHeight };
        })()`,
        returnByValue: true
      });

      const maxScroll = runwayMetrics.result.value.maxScroll;
      console.log(`Runway Max Scroll for ${dev.name}: ${maxScroll}px`);

      for (const m of milestones) {
        const targetScroll = Math.round(maxScroll * m.progress);
        await sendCDP('Runtime.evaluate', {
          expression: `window.scrollTo({ top: ${targetScroll}, behavior: 'instant' })`
        });
        await new Promise((r) => { setTimeout(r, 450); });

        // Capture screenshot
        const shot = await sendCDP('Page.captureScreenshot', { format: 'png' });
        const filename = `cinematic_${dev.name}_${m.id}.png`;
        const filepath = path.join(ARTIFACT_DIR, filename);
        fs.writeFileSync(filepath, Buffer.from(shot.data, 'base64'));
        console.log(`✓ [${dev.name}] Progress ${(m.progress * 100).toFixed(0)}% -> ${filename}: ${m.title}`);
      }
    }

    console.log('\n=== All Milestone Screenshots Captured Successfully across iPhone, Android & Desktop! ===');
    ws.close();
  } catch (err) {
    console.error('Test Suite Error:', err);
    throw err;
  } finally {
    try { chromeProcess.kill(); } catch {}
  }
}

runTestSuite().catch(() => process.exit(1));

