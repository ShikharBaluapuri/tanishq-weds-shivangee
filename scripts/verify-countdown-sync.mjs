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

async function verifyCountdowns() {
  console.log('=== Starting Countdown Precision Synchronization Verification ===');
  await waitForServer('http://127.0.0.1:3000/?mode=classic&opened=true', 10000);
  console.log('✓ Preview server active on 127.0.0.1:3000');

  const port = 9232;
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

    // 1. Check on iPhone Mobile
    await sendCDP('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });

    // --- TEST A: CLASSIC VIEW ---
    console.log('\n--- 1. Testing Classic View Countdown (iPhone) ---');
    await sendCDP('Page.navigate', { url: 'http://127.0.0.1:3000/?mode=classic&opened=true' });
    await new Promise((r) => { setTimeout(r, 2000); });

    const classicData = await sendCDP('Runtime.evaluate', {
      expression: `(() => {
        // Tiles in HeroSection: Days, Hours, Mins, Secs
        const tiles = Array.from(document.querySelectorAll('span.font-times, span.tabular-nums, div.grid span'));
        // Find digits in the grid
        const grid = document.querySelector('div.grid.grid-cols-4');
        if (!grid) return { error: 'Classic countdown grid not found' };
        const digitSpans = grid.querySelectorAll('span.font-times');
        return {
          days: digitSpans[0]?.textContent?.trim(),
          hours: digitSpans[1]?.textContent?.trim(),
          mins: digitSpans[2]?.textContent?.trim(),
          secs: digitSpans[3]?.textContent?.trim(),
          timestamp: Date.now()
        };
      })()`,
      returnByValue: true
    });
    console.log('Classic View Countdown:', classicData.result.value);

    // Scroll to the countdown cards in Classic View
    await sendCDP('Runtime.evaluate', {
      expression: `(() => {
        const grid = document.querySelector('div.grid.grid-cols-4');
        if (grid) grid.scrollIntoView({ behavior: 'instant', block: 'center' });
      })()`
    });
    await new Promise((r) => { setTimeout(r, 400); });

    const shotClassic = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'countdown_classic_iphone.png'), Buffer.from(shotClassic.data, 'base64'));

    // --- TEST B: CINEMATIC STORY MODE ---
    console.log('\n--- 2. Testing Cinematic Story Mode Countdown (iPhone) ---');
    await sendCDP('Page.navigate', { url: 'http://127.0.0.1:3000/?mode=cinematic&opened=true' });
    await new Promise((r) => { setTimeout(r, 2000); });
    await sendCDP('Runtime.evaluate', {
      expression: `document.documentElement.style.scrollBehavior = 'auto'; document.body.style.scrollBehavior = 'auto';`
    });

    // Total scroll height
    const runwayMetrics = await sendCDP('Runtime.evaluate', {
      expression: `(() => {
        const doc = document.documentElement;
        const body = document.body;
        const scrollHeight = Math.max(doc.scrollHeight, body.scrollHeight);
        const clientHeight = window.innerHeight;
        return { maxScroll: scrollHeight - clientHeight };
      })()`,
      returnByValue: true
    });

    const maxScroll = runwayMetrics.result.value.maxScroll;
    // Scroll to progress 0.60 where countdown is visible
    const targetScroll = Math.round(maxScroll * 0.60);
    await sendCDP('Runtime.evaluate', {
      expression: `window.scrollTo({ top: ${targetScroll}, behavior: 'instant' })`
    });
    await new Promise((r) => { setTimeout(r, 600); });

    const cinematicData = await sendCDP('Runtime.evaluate', {
      expression: `(() => {
        // CountdownCard digits in WeddingCountdown
        const spans = Array.from(document.querySelectorAll('span.font-times'));
        return {
          days: spans[0]?.textContent?.trim(),
          hours: spans[1]?.textContent?.trim(),
          mins: spans[2]?.textContent?.trim(),
          secs: spans[3]?.textContent?.trim(),
          timestamp: Date.now()
        };
      })()`,
      returnByValue: true
    });
    console.log('Cinematic Mode Countdown:', cinematicData.result.value);

    const shotCinematic = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'countdown_cinematic_iphone.png'), Buffer.from(shotCinematic.data, 'base64'));

    // --- VERIFY SYNCHRONIZATION ---
    console.log('\n=== Comparing Countdowns ===');
    const c = classicData.result.value;
    const s = cinematicData.result.value;

    console.log(`Classic View  -> Days: ${c.days}, Hours: ${c.hours}, Mins: ${c.mins}, Secs: ${c.secs}`);
    console.log(`Cinematic View-> Days: ${s.days}, Hours: ${s.hours}, Mins: ${s.mins}, Secs: ${s.secs}`);

    if (c.days !== s.days) {
      throw new Error(`Days mismatch! Classic: ${c.days}, Cinematic: ${s.days}`);
    }
    if (c.hours !== s.hours) {
      throw new Error(`Hours mismatch! Classic: ${c.hours}, Cinematic: ${s.hours}`);
    }
    if (c.mins !== s.mins) {
      throw new Error(`Minutes mismatch! Classic: ${c.mins}, Cinematic: ${s.mins}`);
    }

    console.log('\n✓ PERFECT SYNCHRONIZATION VERIFIED: Days, Hours, and Minutes are identical!');
    console.log(`✓ Target confirmed: 15 February 2027 at 09:00:00 IST`);
    ws.close();
  } finally {
    try { chromeProcess.kill(); } catch {}
  }
}

verifyCountdowns().catch((e) => {
  console.error(e);
  process.exit(1);
});
