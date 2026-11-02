import { preview } from 'vite';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import fs from 'node:fs';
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

async function run() {
  const targetUrl = process.argv[2];
  let previewServer = null;
  let baseUrl = '';

  if (targetUrl) {
    baseUrl = targetUrl;
    console.log(`Auditing target URL directly: ${baseUrl}`);
  } else {
    console.log('Starting preview server...');
    previewServer = await preview({ preview: { port: 5175, host: '127.0.0.1' }, logLevel: 'silent' });
    baseUrl = 'http://127.0.0.1:5175';
  }

  console.log('Launching headless Chrome with CDP...');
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

  const VIEWPORTS = [
    { name: 'iPhone SE (320px)', width: 320, height: 667, deviceScaleFactor: 2 },
    { name: 'Galaxy / Android (360px)', width: 360, height: 740, deviceScaleFactor: 2 },
    { name: 'iPhone Mini (375px)', width: 375, height: 812, deviceScaleFactor: 3 },
    { name: 'iPhone 13/14/15 (390px)', width: 390, height: 844, deviceScaleFactor: 3 },
    { name: 'iPhone Plus / XR (414px)', width: 414, height: 896, deviceScaleFactor: 3 },
    { name: 'iPhone Pro Max (430px)', width: 430, height: 932, deviceScaleFactor: 3 },
    { name: 'Desktop (1440px)', width: 1440, height: 900, deviceScaleFactor: 1 },
  ];

  console.log('\n=== AUDITING VIEWPORTS & CRITICAL FIXES ===\n');

  for (const vp of VIEWPORTS) {
    console.log(`\n--- Viewport: ${vp.name} (${vp.width}x${vp.height}) ---`);
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: vp.deviceScaleFactor,
      mobile: vp.width < 1000
    });

    // 1. Audit Envelope & Preloader
    await client.send('Page.navigate', { url: baseUrl });
    await wait(800);

    const envelopeMetrics = await client.send('Runtime.evaluate', {
      expression: `(() => {
        const sealBtn = document.querySelector('button[aria-label*="Envelope"]');
        const coupleHeading = document.querySelector('h1');
        const envelopeContainer = document.querySelector('.aspect-\\\\[1\\\\.54\\\\/1\\\\]');
        
        let sealCentered = false;
        let sealXOffset = 0;
        let sealYOffset = 0;
        if (sealBtn && envelopeContainer) {
          const envRect = envelopeContainer.getBoundingClientRect();
          const sealRect = sealBtn.getBoundingClientRect();
          const envCenterX = envRect.left + envRect.width / 2;
          const sealCenterX = sealRect.left + sealRect.width / 2;
          sealXOffset = Math.abs(envCenterX - sealCenterX);
          
          const expectedFlapTipY = envRect.top + envRect.height * 0.56;
          const sealCenterY = sealRect.top + sealRect.height / 2;
          sealYOffset = Math.abs(expectedFlapTipY - sealCenterY);
          sealCentered = sealXOffset < 4 && sealYOffset < 4;
        }

        const headingRect = coupleHeading ? coupleHeading.getBoundingClientRect() : null;
        const headingFits = headingRect ? (headingRect.width <= window.innerWidth) : false;
        const headingText = coupleHeading ? coupleHeading.innerText.replace(/\\s+/g, ' ').trim() : '';
        const bodyOverflow = document.body.scrollWidth > window.innerWidth;

        return {
          sealCentered,
          sealXOffset,
          sealYOffset,
          headingFits,
          headingWidth: headingRect ? headingRect.width : 0,
          windowWidth: window.innerWidth,
          headingText,
          bodyOverflow
        };
      })()`,
      returnByValue: true
    });

    const env = envelopeMetrics.result.value;
    console.log(`Envelope metrics on ${vp.width}px:`, env);
    assert.equal(env.bodyOverflow, false, `Envelope must not cause horizontal overflow at ${vp.width}px`);
    assert.ok(env.headingFits, `Couple names must fit inside screen width without clipping at ${vp.width}px`);
    assert.ok(env.sealCentered, `Wax seal center must be anchored within 4px of flap apex at ${vp.width}px (dx: ${env.sealXOffset.toFixed(1)}px, dy: ${env.sealYOffset.toFixed(1)}px)`);

    if (vp.width === 375) {
      const screenshot = await client.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(artifactDir, 'mobile_refinement_envelope_375.png'), Buffer.from(screenshot.data, 'base64'));
      console.log('Saved mobile_refinement_envelope_375.png');
    }

    // 2. Audit Main Content Sections
    await client.send('Page.navigate', { url: `${baseUrl}/?opened=true` });
    await wait(800);

    const sectionMetrics = await client.send('Runtime.evaluate', {
      expression: `(() => {
        // A. Hero Date & Venue Badge
        const calendarIcon = document.querySelector('svg.lucide-calendar');
        const pinIcon = document.querySelector('svg.lucide-map-pin');
        const calParent = calendarIcon ? calendarIcon.parentElement : null;
        const pinParent = pinIcon ? pinIcon.parentElement : null;

        // B. Animated Countdown Tiles
        const countdownTiles = Array.from(document.querySelectorAll('.font-variant-numeric\\\\:tabular-nums, [style*="tabular-nums"]'));
        const countdownNumbers = countdownTiles.map(el => el.innerText.trim());

        // C. Itinerary Tabs
        const tab1 = document.getElementById('tab-day-1');
        const tab2 = document.getElementById('tab-day-2');
        let tabOverflow = false;
        let tab1Height = 0;
        let tab2Height = 0;
        if (tab1 && tab2) {
          tabOverflow = tab1.scrollWidth > (tab1.clientWidth + 2) || tab2.scrollWidth > (tab2.clientWidth + 2);
          const r1 = tab1.getBoundingClientRect();
          const r2 = tab2.getBoundingClientRect();
          tab1Height = r1.height;
          tab2Height = r2.height;
        }

        // D. Welcome Section Family Names & Heading
        const footerHeading = document.querySelector('footer h3');
        const familyContainer = footerHeading ? footerHeading.nextElementSibling : null;
        let familyOverflow = false;
        let familyText = '';
        if (familyContainer) {
          familyOverflow = familyContainer.scrollWidth > (familyContainer.clientWidth + 2);
          familyText = familyContainer.innerText.replace(/\\s+/g, ' ').trim();
        }

        // E. Overall Page Horizontal Scroll
        const docOverflow = document.documentElement.scrollWidth > window.innerWidth;

        return {
          hasCalIcon: !!calendarIcon,
          hasPinIcon: !!pinIcon,
          countdownTilesCount: countdownTiles.length,
          countdownNumbers,
          tabOverflow,
          tab1Height,
          tab2Height,
          tab1Text: tab1 ? tab1.innerText.replace(/\\s+/g, ' ').trim() : '',
          tab2Text: tab2 ? tab2.innerText.replace(/\\s+/g, ' ').trim() : '',
          familyOverflow,
          familyText,
          docOverflow,
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: window.innerWidth
        };
      })()`,
      returnByValue: true
    });

    const m = sectionMetrics.result.value;
    console.log(`Page metrics on ${vp.width}px:`, m);
    assert.equal(m.docOverflow, false, `Page must have zero horizontal overflow at ${vp.width}px (scrollWidth: ${m.scrollWidth}, clientWidth: ${m.clientWidth})`);
    assert.equal(m.tabOverflow, false, `Itinerary tabs must not overflow at ${vp.width}px`);
    assert.ok(m.tab1Height >= 44, `Day 1 tab must meet WCAG min tap height >= 44px (actual: ${m.tab1Height}px)`);
    assert.ok(m.tab2Height >= 44, `Day 2 tab must meet WCAG min tap height >= 44px (actual: ${m.tab2Height}px)`);
    assert.equal(m.familyOverflow, false, `Family names must not overflow at ${vp.width}px`);
    assert.ok(m.familyText.includes('Baluapuri Family') && m.familyText.includes('Kushwah Family'), 'Family names must include both Baluapuri and Kushwah');
    assert.ok(m.countdownTilesCount >= 4, 'Must have at least 4 animated countdown tiles with tabular numerals');

    if (vp.width === 375) {
      // Capture Hero section
      const heroScreenshot = await client.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(artifactDir, 'mobile_refinement_hero_375.png'), Buffer.from(heroScreenshot.data, 'base64'));
      console.log('Saved mobile_refinement_hero_375.png');

      // Scroll to Itinerary & capture
      await client.send('Runtime.evaluate', {
        expression: `document.getElementById('itinerary').scrollIntoView({ behavior: 'instant' })`
      });
      await wait(500);
      const itinScreenshot = await client.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(artifactDir, 'mobile_refinement_itinerary_375.png'), Buffer.from(itinScreenshot.data, 'base64'));
      console.log('Saved mobile_refinement_itinerary_375.png');

      // Scroll to Welcome footer & capture
      await client.send('Runtime.evaluate', {
        expression: `document.querySelector('footer').scrollIntoView({ behavior: 'instant' })`
      });
      await wait(500);
      const footerScreenshot = await client.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(artifactDir, 'mobile_refinement_welcome_375.png'), Buffer.from(footerScreenshot.data, 'base64'));
      console.log('Saved mobile_refinement_welcome_375.png');
    }

    if (vp.width === 1440) {
      await client.send('Runtime.evaluate', {
        expression: `window.scrollTo(0, 0)`
      });
      await wait(400);
      const desktopScreenshot = await client.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(artifactDir, 'desktop_refinement_hero_1440.png'), Buffer.from(desktopScreenshot.data, 'base64'));
      console.log('Saved desktop_refinement_hero_1440.png');
    }
  }

  client.close();
  chromeProc.kill();
  if (previewServer) {
    previewServer.httpServer.close();
  }
  console.log('\n=== ALL VIEWPORT AUDITS & SCREENSHOTS COMPLETED SUCCESSFULLY WITH ZERO ERRORS! ===');
}

run().catch((e) => {
  console.error('Audit failed:', e);
  process.exit(1);
});
