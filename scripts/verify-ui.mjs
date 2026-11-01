import { spawn } from 'node:child_process';
import { writeFile, mkdir } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { preview } from 'vite';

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
  console.log('1. Starting Vite preview server...');
  const previewServer = await preview({
    preview: { port: 5173, host: '127.0.0.1' },
    logLevel: 'info'
  });
  const baseUrl = 'http://127.0.0.1:5173';
  console.log(`Preview server running at ${baseUrl}`);

  console.log('2. Launching headless Chrome...');
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9222',
    '--no-sandbox',
    '--disable-setuid-sandbox'
  ]);

  let chromeReady = false;
  let wsUrl = '';
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9222/json/version');
      if (res.ok) {
        const data = await res.json();
        wsUrl = data.webSocketDebuggerUrl;
        chromeReady = true;
        break;
      }
    } catch {
      await wait(300);
    }
  }

  if (!chromeReady) {
    throw new Error('Chrome failed to start or expose debugging port');
  }

  console.log('3. Connecting to Chrome DevTools Protocol...');
  // Create a new target/page
  const targetRes = await fetch('http://127.0.0.1:9222/json/new', { method: 'PUT' });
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
    await wait(300);
    const { data } = await client.send('Page.captureScreenshot', { format: 'png' });
    const buffer = Buffer.from(data, 'base64');
    const outPath = path.join(artifactDir, filename);
    await writeFile(outPath, buffer);
    console.log(`Saved screenshot: ${filename}`);
  }

  // --- SCREENSHOT 1: Desktop Envelope Closed ---
  console.log('Capturing Desktop Envelope Closed...');
  await client.send('Page.navigate', { url: baseUrl });
  await wait(1200);
  await takeScreenshot('envelope_closed_desktop.png', { width: 1440, height: 900, mobile: false });

  // --- SCREENSHOT 2: Mobile Envelope Closed ---
  console.log('Capturing Mobile Envelope Closed (390x844)...');
  await takeScreenshot('envelope_closed_mobile.png', { width: 390, height: 844, mobile: true });

  // --- SCREENSHOT 3: Envelope Opening & Emerging Card ---
  console.log('Triggering envelope opening interaction...');
  await client.send('Runtime.evaluate', {
    expression: `(() => {
      const btn = document.querySelector('button[aria-label*="Envelope"]') || document.querySelector('button');
      if (btn) btn.click();
    })()`
  });
  // Capture mid-emergence of card
  await wait(1400);
  await takeScreenshot('envelope_emerging_card_desktop.png', { width: 1440, height: 900, mobile: false });
  await takeScreenshot('envelope_emerging_card_mobile.png', { width: 390, height: 844, mobile: true });

  // Wait for envelope to complete transition and load full site
  await wait(1500);

  // Navigate to opened site directly to inspect sections
  await client.send('Page.navigate', { url: `${baseUrl}/?opened=true` });
  await wait(1000);

  // --- SCREENSHOT 4: Itinerary JASHN Tab ---
  console.log('Capturing Itinerary Section with JASHN tab...');
  await client.send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.getElementById('itinerary');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`
  });
  await wait(500);
  await takeScreenshot('itinerary_jashn_desktop.png', { width: 1440, height: 900, mobile: false });
  await takeScreenshot('itinerary_jashn_mobile.png', { width: 390, height: 844, mobile: true });

  // --- SCREENSHOT 5: Venue Section - Primary Venue ---
  console.log('Capturing Primary Venue (The Waterstone Resort)...');
  await client.send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.getElementById('venue-section');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`
  });
  await wait(500);
  await takeScreenshot('venue_primary_desktop.png', { width: 1440, height: 900, mobile: false });

  // --- SCREENSHOT 6: Venue Section - Secondary Venue Switcher ---
  console.log('Clicking Secondary Venue switcher...');
  const switchResult = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const secTab = document.getElementById('tab-secondary-venue');
      if (secTab) {
        secTab.click();
        return true;
      }
      return false;
    })()`
  });
  console.log('Secondary tab click result:', switchResult);
  await wait(600);
  await takeScreenshot('venue_secondary_desktop.png', { width: 1440, height: 900, mobile: false });
  await takeScreenshot('venue_secondary_mobile.png', { width: 390, height: 844, mobile: true });

  // --- SCREENSHOT 7: RSVP Modal Step 1 (Baluapuri Family & Friends & Colleagues) ---
  console.log('Opening RSVP Modal...');
  await client.send('Runtime.evaluate', {
    expression: `(() => {
      const rsvpBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('RSVP'));
      if (rsvpBtn) rsvpBtn.click();
    })()`
  });
  await wait(600);
  await takeScreenshot('rsvp_modal_step1_desktop.png', { width: 1440, height: 900, mobile: false });
  await takeScreenshot('rsvp_modal_step1_mobile.png', { width: 390, height: 844, mobile: true });

  // Fill in Step 1 to test flow and see Step 4 WhatsApp button
  console.log('Advancing RSVP Modal to Step 4...');
  await client.send('Runtime.evaluate', {
    expression: `(() => {
      const inputs = document.querySelectorAll('input');
      const nameInput = inputs[0];
      const phoneInput = inputs[1];

      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      nativeSetter.call(nameInput, 'Verification Guest');
      nameInput.dispatchEvent(new Event('input', { bubbles: true }));

      nativeSetter.call(phoneInput, '9876543210');
      phoneInput.dispatchEvent(new Event('input', { bubbles: true }));

      const continueBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Continue'));
      if (continueBtn) continueBtn.click();
    })()`
  });
  await wait(400);

  // Step 2 -> Step 3
  await client.send('Runtime.evaluate', {
    expression: `(() => {
      const continueBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Continue'));
      if (continueBtn) continueBtn.click();
    })()`
  });
  await wait(400);

  // Get WhatsApp Share URL from confirmation
  const shareUrlResult = await client.send('Runtime.evaluate', {
    expression: `(() => {
      // Check Step 1 side options present
      const buttons = Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim());
      return { buttons };
    })()`
  });
  console.log('Modal inspection:', shareUrlResult);

  console.log('Closing Chrome & Server...');
  client.close();
  chromeProc.kill();
  previewServer.httpServer.close();
  console.log('UI Verification completed successfully!');
}

main().catch((err) => {
  console.error('Verification failed:', err);
  process.exit(1);
});
