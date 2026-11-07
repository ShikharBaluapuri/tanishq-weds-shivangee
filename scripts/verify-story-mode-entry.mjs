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
  throw new Error(`Server ${url} not ready`);
}

async function verify() {
  await waitForServer('http://127.0.0.1:3000/?opened=true', 8000);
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

    // 1. iPhone
    await sendCDP('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 3,
      mobile: true
    });
    await sendCDP('Page.navigate', { url: 'http://127.0.0.1:3000/?opened=true' });
    await new Promise((r) => setTimeout(r, 2000));
    const shotMobile = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'classic_iphone_story_mode_entry.png'), Buffer.from(shotMobile.data, 'base64'));
    console.log('✓ Captured classic_iphone_story_mode_entry.png');

    // 2. Desktop
    await sendCDP('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });
    await sendCDP('Page.navigate', { url: 'http://127.0.0.1:3000/?opened=true' });
    await new Promise((r) => setTimeout(r, 2000));
    const shotDesktop = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'classic_desktop_story_mode_entry.png'), Buffer.from(shotDesktop.data, 'base64'));
    console.log('✓ Captured classic_desktop_story_mode_entry.png');

    ws.close();
  } finally {
    try { chromeProcess.kill(); } catch {}
  }
}

verify().catch((e) => { console.error(e); process.exit(1); });

