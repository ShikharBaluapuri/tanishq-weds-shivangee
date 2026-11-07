import http from 'http';
import fs from 'fs';
import { spawn } from 'child_process';

const HTML = `<!DOCTYPE html>
<html>
<head>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Allura&family=Cormorant+Garamond:ital,wght@1,400&family=Great+Vibes&family=Italianno&family=Monsieur+La+Doulaise&family=Parisienne&family=Pinyon+Script&family=Tangerine:wght@700&display=swap" rel="stylesheet">
  <style>
    body { background: #FDFBF7; padding: 30px; font-family: sans-serif; }
    .item { margin-bottom: 25px; padding: 15px; border-bottom: 1px solid #ddd; }
    .name { font-size: 14px; color: #888; margin-bottom: 5px; font-weight: bold; }
    .sample { font-size: 52px; color: #2C3E34; line-height: 1.2; }
    .amp { font-family: 'Cormorant Garamond', serif; font-style: italic; color: #C3A56B; font-size: 38px; margin: 0 10px; }
  </style>
</head>
<body>
  <div class="item">
    <div class="name">1. Alex Brush</div>
    <div class="sample" style="font-family: 'Alex Brush', cursive;">Tanishq<span class="amp">&</span>Shivangee</div>
  </div>
  <div class="item">
    <div class="name">2. Allura</div>
    <div class="sample" style="font-family: 'Allura', cursive;">Tanishq<span class="amp">&</span>Shivangee</div>
  </div>
  <div class="item">
    <div class="name">3. Pinyon Script</div>
    <div class="sample" style="font-family: 'Pinyon Script', cursive;">Tanishq<span class="amp">&</span>Shivangee</div>
  </div>
  <div class="item">
    <div class="name">4. Great Vibes</div>
    <div class="sample" style="font-family: 'Great Vibes', cursive;">Tanishq<span class="amp">&</span>Shivangee</div>
  </div>
  <div class="item">
    <div class="name">5. Italianno</div>
    <div class="sample" style="font-family: 'Italianno', cursive; font-size: 64px;">Tanishq<span class="amp">&</span>Shivangee</div>
  </div>
  <div class="item">
    <div class="name">6. Tangerine (Bold)</div>
    <div class="sample" style="font-family: 'Tangerine', cursive; font-weight: 700; font-size: 70px;">Tanishq<span class="amp">&</span>Shivangee</div>
  </div>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(HTML);
});

server.listen(4833, async () => {
  console.log('Server on 4833');
  const PORT = 9260;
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
      await send('Page.navigate', { url: 'http://localhost:4833' });
      await new Promise((r) => setTimeout(r, 2000));
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('C:\\Users\\Shikhar\\.gemini\\antigravity\\brain\\82dafc91-1507-4db3-8a02-cdb635762c6a\\font_options_comparison.png', Buffer.from(shot.data, 'base64'));
      console.log('Saved font_options_comparison.png');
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

