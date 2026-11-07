import http from 'http';
import fs from 'fs';
import { spawn } from 'child_process';

const svg1 = fs.readFileSync('1.svg', 'utf8');
const svg2 = fs.readFileSync('2.svg', 'utf8');

const HTML = `<!DOCTYPE html>
<html>
<head>
  <style>
    body { background: #222; margin: 0; padding: 20px; display: flex; gap: 20px; justify-content: center; }
    .page-box { width: 540px; height: 960px; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.5); }
    svg { width: 100%; height: 100%; display: block; }
  </style>
</head>
<body>
  <div class="page-box" id="box1">${svg1}</div>
  <div class="page-box" id="box2">${svg2}</div>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(HTML);
});

server.listen(4855, async () => {
  const PORT = 9310;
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
        width: 1200,
        height: 1050,
        deviceScaleFactor: 2,
        mobile: false
      });
      await send('Page.navigate', { url: 'http://localhost:4855' });
      await new Promise((r) => setTimeout(r, 2000));
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('C:\\Users\\Shikhar\\.gemini\\antigravity\\brain\\82dafc91-1507-4db3-8a02-cdb635762c6a\\svg_pages_preview.png', Buffer.from(shot.data, 'base64'));
      console.log('Saved svg_pages_preview.png');
      chrome.kill();
      server.close();
      process.exit(0);
    } catch (e) {
      console.error(e);
      chrome.kill();
      server.close();
      process.exit(1);
    }
  }, 1000);
});
