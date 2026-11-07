import http from 'http';
import { spawn } from 'child_process';

const port = 9228;
const chromeProcess = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless=new',
  '--remote-debugging-port=' + port,
  'about:blank'
]);

async function run() {
  try {
    await new Promise((r) => { setTimeout(r, 2000); });
    const targetRes = await fetch('http://127.0.0.1:' + port + '/json/new', { method: 'PUT' });
    const targetData = await targetRes.json();
    const ws = new globalThis.WebSocket(targetData.webSocketDebuggerUrl);
    await new Promise((r) => { ws.addEventListener('open', r); });

    let msgId = 1;
    function sendCDP(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = msgId++;
        const message = JSON.stringify({ id, method, params });
        const handler = (event) => {
          const parsed = JSON.parse(event.data);
          if (parsed.id === id) {
            ws.removeEventListener('message', handler);
            resolve(parsed.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(message);
      });
    }

    await sendCDP('Page.enable');
    await sendCDP('Runtime.enable');
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 3, mobile: true });
    await sendCDP('Page.navigate', { url: 'http://127.0.0.1:3000/?mode=cinematic' });
    await new Promise((r) => { setTimeout(r, 2000); });

    // Set instant scroll behavior
    await sendCDP('Runtime.evaluate', {
      expression: 'document.documentElement.style.scrollBehavior = "auto"; document.body.style.scrollBehavior = "auto";'
    });

    ws.addEventListener('message', (event) => {
      try {
        const p = JSON.parse(event.data);
        if (p.method === 'Runtime.consoleAPICalled') {
          console.log('[BROWSER CONSOLE]', ...p.params.args.map(a => a.value));
        }
      } catch {}
    });

    // Test at different scroll positions
    for (const s of [6100, 6200, 6250, 6300, 6320, 6329, 6330]) {
      await sendCDP('Runtime.evaluate', {
        expression: `window.scrollTo(0, ${s});`
      });
      await new Promise((r) => { setTimeout(r, 200); });
      const check = await sendCDP('Runtime.evaluate', {
        expression: `(() => {
          const el = document.querySelector(".z-40.flex.items-center.justify-center");
          return {
            s: ${s},
            scrollY: window.scrollY,
            opacity: el ? el.style.opacity : null,
            compOpacity: el ? window.getComputedStyle(el).opacity : null,
            style: el ? el.getAttribute("style") : null
          };
        })()`,
        returnByValue: true
      });
      console.log('Scroll check:', check.result.value);
    }

    const shot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    const fs = (await import('fs')).default;
    fs.writeFileSync('C:\\Users\\Shikhar\\.gemini\\antigravity\\brain\\82dafc91-1507-4db3-8a02-cdb635762c6a\\cinematic_iphone_m18_final_welcome.png', Buffer.from(shot.data, 'base64'));
    console.log('Saved cinematic_iphone_m18_final_welcome.png');

    ws.close();
  } finally {
    try { chromeProcess.kill(); } catch {}
  }
}

run();

