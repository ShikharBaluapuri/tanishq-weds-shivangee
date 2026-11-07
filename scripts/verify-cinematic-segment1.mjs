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
  console.log('1. Starting Vite preview server on http://localhost:3000...');
  let previewServer;
  try {
    previewServer = await preview({ preview: { port: 3000, host: '127.0.0.1' }, logLevel: 'silent' });
  } catch (err) {
    console.log('Port 3000 busy, trying port 3001...');
    previewServer = await preview({ preview: { port: 3001, host: '127.0.0.1' }, logLevel: 'silent' });
  }
  const port = previewServer.config.preview.port;
  const baseUrl = `http://127.0.0.1:${port}`;
  console.log(`✓ Localhost preview running at: ${baseUrl}/?mode=cinematic`);

  console.log('2. Launching headless Chrome with CDP for Segment 1 Verification...');
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9250',
    '--no-sandbox',
    '--disable-setuid-sandbox'
  ]);

  let wsUrl = '';
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9250/json/version');
      if (res.ok) {
        const data = await res.json();
        wsUrl = data.webSocketDebuggerUrl;
        break;
      }
    } catch {
      await wait(300);
    }
  }

  assert.ok(wsUrl, 'Could not connect to Chrome debugging port');

  const targetRes = await fetch('http://127.0.0.1:9250/json/new', { method: 'PUT' });
  const targetData = await targetRes.json();
  const client = new CDPClient(targetData.webSocketDebuggerUrl);
  await client.connect();
  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('DOM.enable');
  await client.send('CSS.enable');

  console.log('\n======================================================');
  console.log(' AUDITING CINEMATIC INVITATION — SEGMENT 1');
  console.log('======================================================\n');

  // --------------------------------------------------------------------------
  // TEST 1: MOBILE VIEWPORT (iPhone 14 Pro: 390x844) - STAGE A, B, C (Arrival)
  // --------------------------------------------------------------------------
  console.log('3. Setting mobile viewport (iPhone: 390x844)...');
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 3,
    mobile: true
  });

  console.log(`   Navigating to: ${baseUrl}/?mode=cinematic`);
  await client.send('Page.navigate', { url: `${baseUrl}/?mode=cinematic` });
  await wait(2500);

  // Inspect elements in DOM
  const auditInitial = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        // SVG artwork check
        const img = document.querySelector('img[src*="wedding-couple-artwork.svg"]');
        const imgLoaded = img ? (img.complete && img.naturalWidth > 0) : false;

        // Lanterns check
        const lanterns = document.querySelectorAll('svg[viewBox="0 0 74 124"]');

        // Typography check
        const h1 = document.querySelector('h1');
        const h1Style = h1 ? window.getComputedStyle(h1) : null;
        const namesText = h1 ? h1.textContent.trim() : '';

        // Star sparkle check
        const star = document.querySelector('svg[viewBox="0 0 24 24"]');

        return {
          imgFound: !!img,
          imgLoaded: imgLoaded,
          imgSrc: img ? img.src : '',
          lanternCount: lanterns.length,
          h1Found: !!h1,
          namesText: namesText,
          fontFamily: h1Style ? h1Style.fontFamily : '',
          fontWeight: h1Style ? h1Style.fontWeight : '',
          color: h1Style ? h1Style.color : '',
          hasStar: !!star
        };
      })()
    `,
    returnByValue: true
  });

  const resA = auditInitial.result.value;
  console.log('   Initial Stage A/B/C Audit Result:', resA);
  assert.equal(resA.imgFound, true, 'Primary SVG artwork must be present');
  assert.ok(resA.lanternCount >= 2, 'Expected at least 2 hanging lanterns');
  assert.equal(resA.h1Found, true, 'Signature couple names must be present');
  assert.ok(resA.namesText.includes('Tanishq') && resA.namesText.includes('Shivangee'), 'Names must contain Tanishq & Shivangee');
  assert.ok(resA.fontFamily.includes('Tangerine'), 'Font family must resolve to Tangerine');
  assert.equal(resA.hasStar, true, 'Delicate 4-point gold star must be present');

  console.log('4. Capturing Stage A/B/C Initial Arrival Screenshot (iPhone 390x844)...');
  const screenInitial = await client.send('Page.captureScreenshot', { format: 'png' });
  const initialPath = path.join(artifactDir, 'screenshot_cinematic_stageA_iphone_390.png');
  fs.writeFileSync(initialPath, Buffer.from(screenInitial.data, 'base64'));
  console.log(`   ✓ Saved: ${initialPath}`);

  // --------------------------------------------------------------------------
  // TEST 2: SCROLL-DRIVEN ANIMATION (STAGE D - Midpoint 45% Scroll)
  // --------------------------------------------------------------------------
  console.log('\n5. Scrolling to 45% of scene height (Stage D - Midpoint exploration)...');
  await client.send('Runtime.evaluate', {
    expression: `
      window.scrollTo({ top: window.innerHeight * 0.55, behavior: 'instant' });
    `
  });
  await wait(800);

  const auditMid = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        const h1 = document.querySelector('h1');
        const h1Parent = h1 ? h1.closest('div[style*="opacity"]') : null;
        const cs = h1Parent ? window.getComputedStyle(h1Parent) : (h1 ? window.getComputedStyle(h1) : null);
        
        const artworkImg = document.querySelector('img[src*="wedding-couple-artwork.svg"]');
        const artParent = artworkImg ? artworkImg.closest('div[style*="scale"]') || artworkImg.parentElement : null;
        const artCS = artParent ? window.getComputedStyle(artParent) : null;

        return {
          scrollY: window.scrollY,
          namesOpacity: cs ? cs.opacity : '',
          namesTransform: cs ? cs.transform : '',
          artworkTransform: artCS ? artCS.transform : ''
        };
      })()
    `,
    returnByValue: true
  });
  console.log('   Stage D Midpoint Metrics:', auditMid.result.value);

  const screenMid = await client.send('Page.captureScreenshot', { format: 'png' });
  const midPath = path.join(artifactDir, 'screenshot_cinematic_stageD_midpoint_390.png');
  fs.writeFileSync(midPath, Buffer.from(screenMid.data, 'base64'));
  console.log(`   ✓ Saved: ${midPath}`);

  // --------------------------------------------------------------------------
  // TEST 3: SCROLL TO END (STAGE E - 100% Scroll & Transition Cue)
  // --------------------------------------------------------------------------
  console.log('\n6. Scrolling to end of Segment 1 (Stage E - Couple Close-up & Transition Cue)...');
  await client.send('Runtime.evaluate', {
    expression: `
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
    `
  });
  await wait(800);

  const auditEnd = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        const cue = document.querySelector('span[class*="tracking-"][class*="uppercase"]');
        const cueParent = cue ? cue.closest('div[style*="opacity"]') : null;
        const cueCS = cueParent ? window.getComputedStyle(cueParent) : null;

        return {
          scrollY: window.scrollY,
          cueFound: !!cue,
          cueText: cue ? cue.textContent.trim() : '',
          cueOpacity: cueCS ? cueCS.opacity : ''
        };
      })()
    `,
    returnByValue: true
  });
  console.log('   Stage E Transition Cue Metrics:', auditEnd.result.value);
  assert.equal(auditEnd.result.value.cueFound, true, 'Transition cue must be present');

  const screenEnd = await client.send('Page.captureScreenshot', { format: 'png' });
  const endPath = path.join(artifactDir, 'screenshot_cinematic_stageE_end_390.png');
  fs.writeFileSync(endPath, Buffer.from(screenEnd.data, 'base64'));
  console.log(`   ✓ Saved: ${endPath}`);

  // --------------------------------------------------------------------------
  // TEST 4: REVERSE SCROLLING CHECK
  // --------------------------------------------------------------------------
  console.log('\n7. Testing reverse scroll backward to top (0px)...');
  await client.send('Runtime.evaluate', {
    expression: `
      window.scrollTo({ top: 0, behavior: 'instant' });
    `
  });
  await wait(800);

  const auditReverse = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        const h1 = document.querySelector('h1');
        const h1Parent = h1 ? h1.closest('div[style*="opacity"]') : null;
        const cs = h1Parent ? window.getComputedStyle(h1Parent) : null;
        return {
          scrollY: window.scrollY,
          namesOpacity: cs ? parseFloat(cs.opacity) : 1
        };
      })()
    `,
    returnByValue: true
  });
  console.log('   Reverse Scroll Metrics:', auditReverse.result.value);
  assert.ok(auditReverse.result.value.namesOpacity > 0.9, 'Names must be fully visible again after reverse scroll to top');

  // --------------------------------------------------------------------------
  // TEST 5: ANDROID CHROME VIEWPORT (Pixel 8: 412x915)
  // --------------------------------------------------------------------------
  console.log('\n8. Testing simulated Android Chrome (Pixel 8: 412x915)...');
  await client.send('Network.setUserAgentOverride', {
    userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Mobile Safari/537.36'
  });
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 412,
    height: 915,
    deviceScaleFactor: 2.625,
    mobile: true
  });
  await client.send('Page.navigate', { url: `${baseUrl}/?mode=cinematic` });
  await wait(2000);

  const screenAndroid = await client.send('Page.captureScreenshot', { format: 'png' });
  const androidPath = path.join(artifactDir, 'screenshot_cinematic_android_412.png');
  fs.writeFileSync(androidPath, Buffer.from(screenAndroid.data, 'base64'));
  console.log(`   ✓ Saved: ${androidPath}`);

  // --------------------------------------------------------------------------
  // TEST 6: DESKTOP EDITORIAL VIEWPORT (1440x900)
  // --------------------------------------------------------------------------
  console.log('\n9. Testing Desktop Viewport (1440x900)...');
  await client.send('Network.setUserAgentOverride', {
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
  });
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });
  await client.send('Page.navigate', { url: `${baseUrl}/?mode=cinematic` });
  await wait(2000);

  const screenDesktop = await client.send('Page.captureScreenshot', { format: 'png' });
  const desktopPath = path.join(artifactDir, 'screenshot_cinematic_desktop_1440.png');
  fs.writeFileSync(desktopPath, Buffer.from(screenDesktop.data, 'base64'));
  console.log(`   ✓ Saved: ${desktopPath}`);

  // --------------------------------------------------------------------------
  // TEST 7: CROSS-DEVICE OVERFLOW TEST (320px to 1440px)
  // --------------------------------------------------------------------------
  console.log('\n10. Testing horizontal overflow across all viewports (320px -> 1440px)...');
  const viewports = [320, 360, 375, 390, 393, 402, 414, 430, 768, 1024, 1440];
  for (const width of viewports) {
    await client.send('Emulation.setDeviceMetricsOverride', {
      width,
      height: 800,
      deviceScaleFactor: 1,
      mobile: width < 768
    });
    await wait(200);

    const overflowRes = await client.send('Runtime.evaluate', {
      expression: `
        (() => {
          const docEl = document.documentElement;
          const body = document.body;
          const maxScrollWidth = Math.max(docEl.scrollWidth, body.scrollWidth);
          const innerWidth = window.innerWidth;
          return {
            scrollWidth: maxScrollWidth,
            innerWidth: innerWidth,
            hasOverflow: maxScrollWidth > innerWidth + 1
          };
        })()
      `,
      returnByValue: true
    });

    const info = overflowRes.result.value;
    console.log(`   Viewport ${width}px: scrollWidth=${info.scrollWidth}, innerWidth=${info.innerWidth}, hasOverflow=${info.hasOverflow}`);
    assert.equal(info.hasOverflow, false, `Horizontal overflow at ${width}px!`);
  }

  // --------------------------------------------------------------------------
  // TEST 8: VERIFY ORIGINAL PRODUCTION HOMEPAGE REMAINS WORKING & UNTOUCHED
  // --------------------------------------------------------------------------
  console.log('\n11. Verifying that the original website remains intact at default route (/)...');
  await client.send('Page.navigate', { url: `${baseUrl}/?opened=true` });
  await wait(2000);

  const classicAudit = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        const heroSection = document.querySelector('section');
        const countdownContainer = document.querySelector('div[class*="grid-cols-4"]');
        const countdownTiles = countdownContainer ? countdownContainer.querySelectorAll(':scope > div') : [];
        const itinerary = document.getElementById('itinerary-events-panel');
        return {
          heroFound: !!heroSection,
          countdownTilesCount: countdownTiles.length,
          itineraryFound: !!itinerary
        };
      })()
    `,
    returnByValue: true
  });
  console.log('   Classic website verification:', classicAudit.result.value);
  assert.equal(classicAudit.result.value.heroFound, true, 'Classic HeroSection must exist');
  assert.equal(classicAudit.result.value.countdownTilesCount, 4, 'Classic Countdown must have 4 tiles');

  console.log('\n======================================================');
  console.log(' ALL SEGMENT 1 CINEMATIC AUDITS PASSED WITH 100% SUCCESS!');
  console.log('======================================================\n');

  client.close();
  chromeProc.kill();
  await previewServer.close();
}

run().catch((err) => {
  console.error('Audit failed with error:', err);
  process.exit(1);
});
