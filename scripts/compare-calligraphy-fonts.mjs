import http from 'http';
import { spawn } from 'child_process';
import fs from 'fs';

const HTML_CONTENT = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Calligraphy Font Comparison - Tanishq & Shivangee</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Allura&family=Cormorant+Garamond:ital,wght@1,300;1,400&family=Great+Vibes&family=Parisienne&family=Pinyon+Script&family=Plus+Jakarta+Sans:wght@400;600&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background: #111a14;
      color: #e8e3d5;
      padding: 30px;
    }
    h1 {
      font-size: 24px;
      text-align: center;
      margin-bottom: 24px;
      color: #C3A56B;
      letter-spacing: 2px;
      text-transform: uppercase;
    }
    .grid {
      display: flex;
      flex-direction: column;
      gap: 28px;
      max-width: 1000px;
      margin: 0 auto;
    }
    .card {
      background: #18241c;
      border: 1px solid rgba(195, 165, 107, 0.3);
      border-radius: 12px;
      overflow: hidden;
      padding: 20px;
    }
    .font-title {
      font-size: 16px;
      font-weight: 600;
      color: #C3A56B;
      margin-bottom: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .badge {
      font-size: 11px;
      padding: 3px 8px;
      border-radius: 4px;
      background: rgba(195, 165, 107, 0.2);
      border: 1px solid #C3A56B;
    }
    .preview-box {
      border-radius: 8px;
      padding: 24px 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 12px;
      text-align: center;
    }
    .preview-dark {
      background: #1E2F23;
      border: 1px solid rgba(195, 165, 107, 0.2);
    }
    .preview-light {
      background: #F5F0E5;
      border: 1px solid rgba(195, 165, 107, 0.3);
    }
    .calligraphy-dark {
      color: #F5F0E5;
      font-size: 48px;
      line-height: 1.2;
      white-space: nowrap;
    }
    .calligraphy-light {
      color: #343F35;
      font-size: 48px;
      line-height: 1.2;
      white-space: nowrap;
    }
    .amp {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      color: #C3A56B;
      font-size: 32px;
      margin: 0 16px;
      font-weight: 300;
    }
    .glyph-analysis {
      font-size: 13px;
      color: #a4b5a7;
      display: flex;
      gap: 20px;
      padding-top: 8px;
      border-top: 1px solid rgba(255,255,255,0.06);
    }
    .glyph-tag {
      font-weight: 600;
      color: #e8e3d5;
    }
  </style>
</head>
<body>
  <h1>Calligraphy Font Evaluation & Glyph Legibility</h1>
  <div class="grid">

    <!-- 1. Pinyon Script (Current) -->
    <div class="card">
      <div class="font-title">
        <span>1. Pinyon Script (Current)</span>
        <span class="badge" style="border-color: #e76f51; color: #e76f51;">Current (Flawed Capital 'S')</span>
      </div>
      <div class="preview-box preview-dark">
        <div class="calligraphy-dark" style="font-family: 'Pinyon Script', cursive;">
          Tanishq <span class="amp">&amp;</span> Shivangee
        </div>
      </div>
      <div class="preview-box preview-light">
        <div class="calligraphy-light" style="font-family: 'Pinyon Script', cursive;">
          Tanishq <span class="amp">&amp;</span> Shivangee
        </div>
      </div>
      <div class="glyph-analysis">
        <div><span class="glyph-tag">Capital S:</span> Unclear flourish; loop makes it look like a T, J, or ornament.</div>
        <div><span class="glyph-tag">Capital T:</span> Ornate serif swash.</div>
      </div>
    </div>

    <!-- 2. Alex Brush -->
    <div class="card">
      <div class="font-title">
        <span>2. Alex Brush</span>
        <span class="badge" style="border-color: #2a9d8f; color: #2a9d8f;">Luxury Copperplate (Clear 'S')</span>
      </div>
      <div class="preview-box preview-dark">
        <div class="calligraphy-dark" style="font-family: 'Alex Brush', cursive; font-size: 54px;">
          Tanishq <span class="amp">&amp;</span> Shivangee
        </div>
      </div>
      <div class="preview-box preview-light">
        <div class="calligraphy-light" style="font-family: 'Alex Brush', cursive; font-size: 54px;">
          Tanishq <span class="amp">&amp;</span> Shivangee
        </div>
      </div>
      <div class="glyph-analysis">
        <div><span class="glyph-tag">Capital S:</span> Perfectly defined copperplate S. 100% recognizable.</div>
        <div><span class="glyph-tag">Capital T:</span> Graceful flowing top bar, balanced entry swash.</div>
      </div>
    </div>

    <!-- 3. Allura -->
    <div class="card">
      <div class="font-title">
        <span>3. Allura</span>
        <span class="badge" style="border-color: #2a9d8f; color: #2a9d8f;">Formal Wedding Script (Clear 'S')</span>
      </div>
      <div class="preview-box preview-dark">
        <div class="calligraphy-dark" style="font-family: 'Allura', cursive; font-size: 54px;">
          Tanishq <span class="amp">&amp;</span> Shivangee
        </div>
      </div>
      <div class="preview-box preview-light">
        <div class="calligraphy-light" style="font-family: 'Allura', cursive; font-size: 54px;">
          Tanishq <span class="amp">&amp;</span> Shivangee
        </div>
      </div>
      <div class="glyph-analysis">
        <div><span class="glyph-tag">Capital S:</span> Flowing traditional wedding calligraphy S. Unmistakable.</div>
        <div><span class="glyph-tag">Capital T:</span> Elegant cursive capital T with soft loop.</div>
      </div>
    </div>

    <!-- 4. Great Vibes -->
    <div class="card">
      <div class="font-title">
        <span>4. Great Vibes</span>
        <span class="badge">Classic Script</span>
      </div>
      <div class="preview-box preview-dark">
        <div class="calligraphy-dark" style="font-family: 'Great Vibes', cursive; font-size: 54px;">
          Tanishq <span class="amp">&amp;</span> Shivangee
        </div>
      </div>
      <div class="preview-box preview-light">
        <div class="calligraphy-light" style="font-family: 'Great Vibes', cursive; font-size: 54px;">
          Tanishq <span class="amp">&amp;</span> Shivangee
        </div>
      </div>
      <div class="glyph-analysis">
        <div><span class="glyph-tag">Capital S:</span> Flowing ascending loop S.</div>
        <div><span class="glyph-tag">Capital T:</span> Dramatic flourished crossbar.</div>
      </div>
    </div>

  </div>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(HTML_CONTENT);
});

server.listen(4821, async () => {
  console.log('Comparison server listening on http://localhost:4821');

  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9227',
    '--no-sandbox',
    '--disable-setuid-sandbox'
  ]);

  let wsUrl = '';
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9227/json/version');
      if (res.ok) {
        const data = await res.json();
        wsUrl = data.webSocketDebuggerUrl;
        break;
      }
    } catch {
      await new Promise((r) => { setTimeout(r, 200); });
    }
  }

  try {
    const targetRes = await fetch('http://127.0.0.1:9227/json/new', { method: 'PUT' });
    const targetData = await targetRes.json();
    const targetWsUrl = targetData.webSocketDebuggerUrl;

    const ws = new globalThis.WebSocket(targetWsUrl);
    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });

    let msgId = 1;
    function send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = msgId++;
        const onMessage = (event) => {
          const msg = JSON.parse(event.data);
          if (msg.id === id) {
            ws.removeEventListener('message', onMessage);
            if (msg.error) reject(msg.error);
            else resolve(msg.result);
          }
        };
        ws.addEventListener('message', onMessage);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1100,
      height: 1600,
      deviceScaleFactor: 2,
      mobile: false
    });

    await send('Page.navigate', { url: 'http://localhost:4821' });
    await new Promise((r) => { setTimeout(r, 3000); }); // wait for Google Fonts

    const screenshot = await send('Page.captureScreenshot', { format: 'png' });
    const buffer = Buffer.from(screenshot.data, 'base64');
    const outPath = 'C:/Users/Shikhar/.gemini/antigravity/brain/82dafc91-1507-4db3-8a02-cdb635762c6a/calligraphy_font_comparison.png';
    fs.writeFileSync(outPath, buffer);
    console.log('Saved comparison screenshot to:', outPath);

    ws.close();
  } catch (err) {
    console.error('CDP error:', err);
  } finally {
    chromeProc.kill();
    server.close();
  }
});
