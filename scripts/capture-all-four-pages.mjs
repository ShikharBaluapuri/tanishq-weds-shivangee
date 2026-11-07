import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const PORT = 9255;
const ARTIFACTS_DIR = 'C:\\Users\\Shikhar\\.gemini\\antigravity\\brain\\82dafc91-1507-4db3-8a02-cdb635762c6a';

const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless=new',
  '--remote-debugging-port=' + PORT,
  'about:blank'
]);

setTimeout(async () => {
  try {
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

    async function capturePage(p, filenameMob, filenameDesk) {
      // 1. Mobile (390x844)
      await send('Emulation.setDeviceMetricsOverride', {
        width: 390,
        height: 844,
        deviceScaleFactor: 2,
        mobile: true
      });
      await send('Page.navigate', { url: 'http://127.0.0.1:3000/?mode=cinematic&opened=true' });
      await new Promise((r) => setTimeout(r, 1200));
      await send('Runtime.evaluate', {
        expression: `(() => {
          const maxScroll = document.body.scrollHeight - window.innerHeight;
          window.scrollTo({ top: ${p} * maxScroll, behavior: 'instant' });
        })()`
      });
      await new Promise((r) => setTimeout(r, 600));
      const shotMob = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(ARTIFACTS_DIR, filenameMob), Buffer.from(shotMob.data, 'base64'));
      console.log(`Saved mobile: ${filenameMob} at p=${p}`);

      // 2. Desktop (1280x800)
      await send('Emulation.setDeviceMetricsOverride', {
        width: 1280,
        height: 800,
        deviceScaleFactor: 2,
        mobile: false
      });
      await send('Runtime.evaluate', {
        expression: `(() => {
          const maxScroll = document.body.scrollHeight - window.innerHeight;
          window.scrollTo({ top: ${p} * maxScroll, behavior: 'instant' });
        })()`
      });
      await new Promise((r) => setTimeout(r, 600));
      const shotDesk = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(ARTIFACTS_DIR, filenameDesk), Buffer.from(shotDesk.data, 'base64'));
      console.log(`Saved desktop: ${filenameDesk} at p=${p}`);
    }

    console.log('--- Capturing All 4 Elevated Book Pages & Final Welcome ---');
    await capturePage(0.78, 'v2_06_day1_redesigned_mobile.png', 'v2_06_day1_redesigned_desktop.png');
    await capturePage(0.85, 'v2_07_day2_redesigned_mobile.png', 'v2_07_day2_redesigned_desktop.png');
    await capturePage(0.91, 'v2_08_primary_venue_mobile.png', 'v2_08_primary_venue_desktop.png');
    await capturePage(0.965, 'v2_09_secondary_venue_mobile.png', 'v2_09_secondary_venue_desktop.png');
    await capturePage(0.995, 'v2_10_final_welcome_mobile.png', 'v2_10_final_welcome_desktop.png');

    console.log('--- All Captures Completed! ---');
    ws.close();
  } catch (err) {
    console.error('Error:', err);
  } finally {
    chrome.kill();
  }
}, 1000);

