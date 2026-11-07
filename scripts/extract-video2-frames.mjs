import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Shikhar\\.gemini\\antigravity\\brain\\82dafc91-1507-4db3-8a02-cdb635762c6a';

async function wait(ms) {
  return new Promise((r) => {
    setTimeout(r, ms);
  });
}

async function run() {
  const htmlPath = path.join(artifactDir, 'scroll_video2_player.html');
  const videoUri = 'file:///E:/T&S/public/artwork/reference-scroll-video-2.mp4';
  
  fs.writeFileSync(htmlPath, `
  <!DOCTYPE html>
  <html>
  <body style="margin:0; background:#000; display:flex; justify-content:center; align-items:center; height:100vh;">
    <video id="vid" src="${videoUri}" playsinline muted style="max-height:100vh; max-width:100vw;"></video>
  </body>
  </html>
  `);

  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9290',
    '--no-sandbox'
  ]);

  let wsUrl = '';
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9290/json/version');
      if (res.ok) {
        const data = await res.json();
        wsUrl = data.webSocketDebuggerUrl;
        break;
      }
    } catch {
      await wait(300);
    }
  }

  const targetRes = await fetch('http://127.0.0.1:9290/json/new', { method: 'PUT' });
  const targetData = await targetRes.json();
  const ws = new WebSocket(targetData.webSocketDebuggerUrl);
  await new Promise((r) => {
    ws.onopen = () => r();
  });

  const send = (method, params = {}) => new Promise((resolve) => {
    const id = Math.floor(Math.random() * 100000);
    const handler = (event) => {
      const d = JSON.parse(event.data);
      if (d.id === id) {
        ws.removeEventListener('message', handler);
        resolve(d.result);
      }
    };
    ws.addEventListener('message', handler);
    ws.send(JSON.stringify({ id, method, params }));
  });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 450, height: 800, deviceScaleFactor: 2, mobile: true });
  await send('Page.navigate', { url: `file://${htmlPath}` });
  await wait(1500);

  // Get duration
  const durRes = await send('Runtime.evaluate', {
    expression: `
      new Promise((res) => {
        const v = document.getElementById('vid');
        if (v.readyState >= 1) res(v.duration);
        else v.onloadedmetadata = () => res(v.duration);
      })
    `,
    awaitPromise: true,
    returnByValue: true
  });
  const duration = durRes.result.value || 5;
  console.log('Video 2 duration:', duration);

  const points = [0.05, 0.2, 0.4, 0.6, 0.8, 0.98];
  for (let i = 0; i < points.length; i++) {
    const t = duration * points[i];
    await send('Runtime.evaluate', {
      expression: `
        new Promise((res) => {
          const v = document.getElementById('vid');
          v.currentTime = ${t};
          v.onseeked = () => res(true);
        })
      `,
      awaitPromise: true
    });
    await wait(300);
    const ss = await send('Page.captureScreenshot', { format: 'png' });
    const p = path.join(artifactDir, `video2_ref_frame_${i + 1}.png`);
    fs.writeFileSync(p, Buffer.from(ss.data, 'base64'));
    console.log(`Saved: video2_ref_frame_${i + 1}.png at time ${t.toFixed(2)}s`);
  }

  ws.close();
  chromeProc.kill();
  console.log('Done extracting video 2 frames');
}

run().catch(console.error);
