import http from 'http';
import fs from 'fs';
import { spawn } from 'child_process';

const HTML = `<!DOCTYPE html>
<html>
<head>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,400&family=Pinyon+Script&display=swap" rel="stylesheet">
  <style>
    body { background: #FDFBF7; padding: 40px; margin: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .star-row {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
    }
    .line {
      width: 48px;
      height: 0.75px;
      background: rgba(195, 165, 107, 0.6);
    }
    .star-icon {
      color: #C3A56B;
      font-size: 15px;
      line-height: 1;
    }
    .couple-title {
      font-family: 'Pinyon Script', cursive;
      font-size: 68px;
      color: #2D4A3E;
      line-height: 1.1;
      display: flex;
      align-items: center;
      justify-content: center;
      letter-spacing: 0.02em;
    }
    .amp {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      color: #C3A56B;
      font-size: 44px;
      margin: 0 16px;
      font-weight: 300;
    }
  </style>
</head>
<body>
  <div class="star-row">
    <div class="line"></div>
    <div class="star-icon">✧</div>
    <div class="line"></div>
  </div>
  <div class="couple-title">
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

server.listen(4844, async () => {
  const PORT = 9280;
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
      await send('Page.navigate', { url: 'http://localhost:4844' });
      await new Promise((r) => setTimeout(r, 1500));
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('C:\\Users\\Shikhar\\.gemini\\antigravity\\brain\\82dafc91-1507-4db3-8a02-cdb635762c6a\\pinyon_script_verified.png', Buffer.from(shot.data, 'base64'));
      console.log('Saved pinyon_script_verified.png');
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

