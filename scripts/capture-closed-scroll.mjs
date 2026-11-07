import fs from 'fs';
import { spawn } from 'child_process';

const PORT = 9292;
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
    await send('Emulation.setDeviceMetricsOverride', {
      width: 412,
      height: 915,
      deviceScaleFactor: 2,
      mobile: true
    });

    await send('Page.navigate', { url: 'http://127.0.0.1:3000/' });
    await new Promise((r) => setTimeout(r, 2000));

    // Open envelope
    await send('Runtime.evaluate', {
      expression: `
        const btn = document.querySelector('button');
        if (btn) btn.click();
      `
    });
    await new Promise((r) => setTimeout(r, 1500));

    // Scroll to closed scroll rod state (p ~ 0.315)
    await send('Runtime.evaluate', {
      expression: `
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo(0, totalHeight * 0.315);
      `
    });
    await new Promise((r) => setTimeout(r, 1200));

    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:\\Users\\Shikhar\\.gemini\\antigravity\\brain\\82dafc91-1507-4db3-8a02-cdb635762c6a\\v2_12_closed_royal_scroll_mobile.png', Buffer.from(shot.data, 'base64'));
    console.log('Saved v2_12_closed_royal_scroll_mobile.png');

    chrome.kill();
    process.exit(0);
  } catch (e) {
    console.error(e);
    chrome.kill();
    process.exit(1);
  }
}, 1000);
