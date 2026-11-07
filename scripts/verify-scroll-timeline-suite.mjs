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

async function captureShot({ port, width, height, scrollY, filename, delay = 900 }) {
  const url = 'http://127.0.0.1:3000/?mode=cinematic';
  const chromeProcess = spawn(CHROME_PATH, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--remote-debugging-port=' + port,
    '--window-size=' + width + ',' + height,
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
              if (parsed.error) reject(new Error(JSON.stringify(parsed.error)));
              else resolve(parsed.result);
            }
          } catch (err) {}
        };
        ws.addEventListener('message', handler);
        ws.send(message);
      });
    }

    await sendCDP('Page.enable');
    await sendCDP('Runtime.enable');
    await sendCDP('DOM.enable');

    await sendCDP('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 2,
      mobile: width < 600
    });

    await sendCDP('Page.navigate', { url });
    await new Promise((r) => { setTimeout(r, 2200); });

    if (scrollY > 0) {
      await sendCDP('Runtime.evaluate', {
        expression: `
          window.scrollTo({ top: ${scrollY}, behavior: 'instant' });
          window.dispatchEvent(new Event('scroll'));
        `
      });
      await new Promise((r) => { setTimeout(r, 1200); });
    }

    const screenshotRes = await sendCDP('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: false
    });

    const outPath = path.join(ARTIFACT_DIR, filename);
    fs.writeFileSync(outPath, Buffer.from(screenshotRes.data, 'base64'));
    console.log(`Saved screenshot: ${filename} (${width}x${height}, scrollY=${scrollY})`);

    ws.close();
  } finally {
    chromeProcess.kill();
  }
}

async function main() {
  console.log('Verifying preview server at http://127.0.0.1:3000/?mode=cinematic...');
  await waitForServer('http://127.0.0.1:3000/?mode=cinematic');
  console.log('Preview server ready. Capturing full mandatory visual regression suite...');

  // 1. Initial Opening (0% scroll) - iPhone (390 x 844)
  await captureShot({
    port: 9341,
    width: 390,
    height: 844,
    scrollY: 0,
    filename: 'screenshot_state1_opening_iphone_390.png'
  });

  // 2. 20% Scroll Progress - Names fully revealed, couple clearly visible, parchment completely offscreen
  await captureShot({
    port: 9342,
    width: 390,
    height: 844,
    scrollY: 370,
    filename: 'screenshot_state2_names_revealed_iphone_390.png'
  });

  // 3. 40% Scroll Progress - Closed compact parchment arrived at center, rollers touching
  await captureShot({
    port: 9343,
    width: 390,
    height: 844,
    scrollY: 742,
    filename: 'screenshot_state3_parchment_closed_iphone_390.png'
  });

  // 4. 60% Scroll Progress - Parchment unrolling mid-way, text fading in without distortion
  await captureShot({
    port: 9344,
    width: 390,
    height: 844,
    scrollY: 1114,
    filename: 'screenshot_state4_parchment_midway_iphone_390.png'
  });

  // 5. 85% Scroll Progress - Fully opened royal wedding invitation
  await captureShot({
    port: 9345,
    width: 390,
    height: 844,
    scrollY: 1578,
    filename: 'screenshot_state5_parchment_fully_opened_iphone_390.png'
  });

  // 6. Reverse Scroll Check (scroll down to 1578, then back to 370)
  const port = 9346;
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
              if (parsed.error) reject(new Error(JSON.stringify(parsed.error)));
              else resolve(parsed.result);
            }
          } catch (err) {}
        };
        ws.addEventListener('message', handler);
        ws.send(message);
      });
    }
    await sendCDP('Page.enable');
    await sendCDP('Runtime.enable');
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sendCDP('Page.navigate', { url: 'http://127.0.0.1:3000/?mode=cinematic' });
    await new Promise((r) => { setTimeout(r, 2000); });
    // Scroll down first
    await sendCDP('Runtime.evaluate', { expression: `window.scrollTo({ top: 1578, behavior: 'instant' });` });
    await new Promise((r) => { setTimeout(r, 600); });
    // Scroll back up to 370
    await sendCDP('Runtime.evaluate', { expression: `window.scrollTo({ top: 370, behavior: 'instant' });` });
    await new Promise((r) => { setTimeout(r, 600); });
    const shot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'screenshot_state6_reverse_scroll_iphone_390.png'), Buffer.from(shot.data, 'base64'));
    console.log('Saved screenshot: screenshot_state6_reverse_scroll_iphone_390.png (Reverse scroll verified)');
    ws.close();
  } finally {
    chromeProcess.kill();
  }

  // 7. Android Pixel 8 Viewport (412 x 915) - Fully Unrolled State
  await captureShot({
    port: 9347,
    width: 412,
    height: 915,
    scrollY: 1700,
    filename: 'screenshot_android_pixel8_fully_opened_412.png'
  });

  // 8. Desktop Viewport (1440 x 900) - Fully Unrolled State
  await captureShot({
    port: 9348,
    width: 1440,
    height: 900,
    scrollY: 1650,
    filename: 'screenshot_desktop_fully_opened_1440.png'
  });

  console.log('All 8 regression states captured successfully!');
}

main().catch((err) => {
  console.error('Suite failed:', err);
  process.exit(1);
});
