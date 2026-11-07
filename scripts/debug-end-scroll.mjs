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

    await sendCDP('Page.navigate', { url: 'http://127.0.0.1:3000/?mode=cinematic' });
    await new Promise((r) => { setTimeout(r, 2000); });

    // Scroll to 100%
    const res = await sendCDP('Runtime.evaluate', {
      expression: '(() => { const max = document.documentElement.scrollHeight - window.innerHeight; window.scrollTo(0, max); return { scrollY: window.scrollY, max }; })()',
      returnByValue: true
    });
    console.log('Scroll metrics:', res.result.value);

    await new Promise((r) => { setTimeout(r, 1000); });

    const domCheck = await sendCDP('Runtime.evaluate', {
      expression: `(() => {
        const divs = Array.from(document.querySelectorAll("div")).filter(d => d.textContent.includes("Awaiting to Welcome"));
        return divs.map(d => ({
          text: d.textContent.slice(0, 50),
          display: window.getComputedStyle(d).display,
          opacity: window.getComputedStyle(d).opacity,
          visibility: window.getComputedStyle(d).visibility,
          zIndex: window.getComputedStyle(d).zIndex,
          rect: d.getBoundingClientRect()
        }));
      })()`,
      returnByValue: true
    });
    console.log('Final welcome div search:', JSON.stringify(domCheck.result.value, null, 2));

    ws.close();
  } finally {
    try { chromeProcess.kill(); } catch {}
  }
}

run();

