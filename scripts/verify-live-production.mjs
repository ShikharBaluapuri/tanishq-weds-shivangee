import { spawn } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Shikhar\\.gemini\\antigravity\\brain\\82dafc91-1507-4db3-8a02-cdb635762c6a';

async function wait(ms) {
  return new Promise((r) => {
    setTimeout(r, ms);
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 1;
    this.callbacks = new Map();
  }
  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
    });
    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.id && this.callbacks.has(data.id)) {
        const { resolve, reject } = this.callbacks.get(data.id);
        this.callbacks.delete(data.id);
        if (data.error) reject(data.error);
        else resolve(data.result);
      }
    };
  }
  send(method, params = {}) {
    const id = this.id++;
    return new Promise((resolve, reject) => {
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    this.ws.close();
  }
}

async function main() {
  const baseUrl = 'https://tanishqwedsshivangee.vercel.app';
  console.log(`Verifying live production URL: ${baseUrl}`);

  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9224',
    '--no-sandbox',
    '--disable-setuid-sandbox'
  ]);

  let wsUrl = '';
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9224/json/version');
      if (res.ok) {
        const data = await res.json();
        wsUrl = data.webSocketDebuggerUrl;
        break;
      }
    } catch {
      await wait(300);
    }
  }

  const targetRes = await fetch('http://127.0.0.1:9224/json/new', { method: 'PUT' });
  const targetData = await targetRes.json();
  const client = new CDPClient(targetData.webSocketDebuggerUrl);
  await client.connect();
  await client.send('Page.enable');
  await client.send('Runtime.enable');

  async function takeScreenshot(filename, viewport = { width: 1440, height: 900, mobile: false }) {
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 2,
      mobile: viewport.mobile
    });
    await wait(400);
    const { data } = await client.send('Page.captureScreenshot', { format: 'png' });
    const buffer = Buffer.from(data, 'base64');
    await writeFile(path.join(artifactDir, filename), buffer);
    console.log(`Captured production screenshot: ${filename}`);
  }

  // 1. Live Envelope Desktop
  await client.send('Page.navigate', { url: baseUrl });
  await wait(1800);
  await takeScreenshot('live_production_envelope_desktop.png', { width: 1440, height: 900, mobile: false });

  // 2. Live Envelope Mobile
  await takeScreenshot('live_production_envelope_mobile.png', { width: 390, height: 844, mobile: true });

  // 3. Live Itinerary with JASHN
  await client.send('Page.navigate', { url: `${baseUrl}/?opened=true` });
  await wait(1500);
  await client.send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.getElementById('itinerary');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`
  });
  await wait(500);
  await takeScreenshot('live_production_itinerary_jashn.png', { width: 1440, height: 900, mobile: false });

  // 4. Live Secondary Venue (Hotel The Karan)
  await client.send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.getElementById('venue-section');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      const secTab = document.getElementById('tab-secondary-venue');
      if (secTab) secTab.click();
    })()`
  });
  await wait(600);
  await takeScreenshot('live_production_venue_secondary.png', { width: 1440, height: 900, mobile: false });

  // 5. Live RSVP Modal (2 options, Baluapuri Family & Friends & Colleagues)
  await client.send('Runtime.evaluate', {
    expression: `(() => {
      const rsvpBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('RSVP'));
      if (rsvpBtn) rsvpBtn.click();
    })()`
  });
  await wait(600);
  await takeScreenshot('live_production_rsvp_step1.png', { width: 1440, height: 900, mobile: false });

  client.close();
  chromeProc.kill();
  console.log('Live production verification completed!');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

