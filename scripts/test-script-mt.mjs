import http from 'http';
import fs from 'fs';
import { spawn } from 'child_process';

const fontBase64 = fs.readFileSync('C:\\Windows\\Fonts\\SCRIPTBL.TTF').toString('base64');

const HTML = `<!DOCTYPE html>
<html>
<head>
  <style>
    @font-face {
      font-family: 'Script MT Bold Local';
      src: url('data:font/truetype;charset=utf-8;base64,${fontBase64}') format('truetype');
      font-weight: bold;
      font-style: normal;
    }
    body { background: #FDFBF7; padding: 40px; }
    .title {
      font-family: 'Script MT Bold Local', cursive;
      font-size: 58px;
      color: #2C3E34;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .amp {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      color: #C3A56B;
      font-size: 40px;
      margin: 0 16px;
      font-weight: 300;
    }
    .star {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      margin-bottom: 12px;
    }
    .line {
      width: 40px;
      height: 1px;
      background: #C3A56B;
    }
    .star-icon {
      color: #C3A56B;
      font-size: 14px;
    }
  </style>
</head>
<body>
  <div class="star">
    <div class="line"></div>
    <div class="star-icon">✧</div>
    <div class="line"></div>
  </div>
  <div class="title">
    <span>Tanishq</span>
    <span class="amp">&</span>
    <span>Shivangee</span>
  </div>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(HTML);
});

server.listen(4839, async () => {
  const PORT = 9265;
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
      await send('Page.navigate', { url: 'http://localhost:4839' });
      await new Promise((r) => setTimeout(r, 1500));
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('C:\\Users\\Shikhar\\.gemini\\antigravity\\brain\\82dafc91-1507-4db3-8a02-cdb635762c6a\\script_mt_bold_render.png', Buffer.from(shot.data, 'base64'));
      console.log('Saved script_mt_bold_render.png');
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

