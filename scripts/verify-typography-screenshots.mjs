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
        req.setTimeout(1500, () => req.destroy());
      });
      return true;
    } catch {
      await new Promise((r) => { setTimeout(r, 400); });
    }
  }
  throw new Error(`Server ${url} did not become ready within ${timeout}ms`);
}



async function captureState({ port, width, height, scrollY, filename, cropElement = null }) {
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
    const wsEndpoint = targetData.webSocketDebuggerUrl;

    const ws = new globalThis.WebSocket(wsEndpoint);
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
        expression: `window.scrollTo({ top: ${scrollY}, behavior: 'instant' });`
      });
      await new Promise((r) => { setTimeout(r, 900); });
    }

    const screenshotRes = await sendCDP('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: false
    });

    const outPath = path.join(ARTIFACT_DIR, filename);
    fs.writeFileSync(outPath, Buffer.from(screenshotRes.data, 'base64'));
    console.log(`Saved screenshot: ${outPath} (${width}x${height}, scrollY=${scrollY})`);

    ws.close();
  } finally {
    chromeProcess.kill();
  }
}

async function main() {
  console.log('Verifying preview server at http://127.0.0.1:3000/?mode=cinematic...');
  await waitForServer('http://127.0.0.1:3000/?mode=cinematic');
  console.log('Preview server ready.');

  // 1. iPhone 390x844 - Opening scene (ScrollY = 120 so names fade in at full opacity)
  await captureState({
    port: 9331,
    width: 390,
    height: 844,
    scrollY: 100,
    filename: 'screenshot_names_tangerine_iphone_390.png'
  });

  // 2. Android 412x915 - Opening scene
  await captureState({
    port: 9332,
    width: 412,
    height: 915,
    scrollY: 100,
    filename: 'screenshot_names_tangerine_android_412.png'
  });

  // 3. Desktop 1440x900 - Opening scene
  await captureState({
    port: 9333,
    width: 1440,
    height: 900,
    scrollY: 100,
    filename: 'screenshot_names_tangerine_desktop_1440.png'
  });

  // 4. iPhone 390x844 - Fully unrolled parchment card (ScrollY = 1100)
  await captureState({
    port: 9334,
    width: 390,
    height: 844,
    scrollY: 1150,
    filename: 'screenshot_parchment_names_iphone_390.png'
  });

  console.log('All verification screenshots captured successfully!');
}

main().catch((err) => {
  console.error('Screenshot capture failed:', err);
  process.exit(1);
});
