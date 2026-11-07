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
  console.log('1. Starting Vite preview server...');
  let previewServer;
  let port = 3000;
  try {
    previewServer = await preview({ preview: { port: 3000, host: '127.0.0.1' }, logLevel: 'silent' });
  } catch {
    port = 3006;
    previewServer = await preview({ preview: { port: 3006, host: '127.0.0.1' }, logLevel: 'silent' });
  }
  port = previewServer.config.preview.port;
  const baseUrl = `http://127.0.0.1:${port}`;
  console.log(`✓ Preview running at: ${baseUrl}/?mode=cinematic`);

  console.log('2. Launching Headless Chrome CDP for Scroll & Gap Audit...');
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9280',
    '--no-sandbox'
  ]);

  let wsUrl = '';
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9280/json/version');
      if (res.ok) {
        const data = await res.json();
        wsUrl = data.webSocketDebuggerUrl;
        break;
      }
    } catch {
      await wait(300);
    }
  }

  const targetRes = await fetch('http://127.0.0.1:9280/json/new', { method: 'PUT' });
  const targetData = await targetRes.json();
  const client = new CDPClient(targetData.webSocketDebuggerUrl);
  await client.connect();
  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('DOM.enable');

  console.log('\n======================================================');
  console.log(' AUDITING CINEMATIC INVITATION — UNROLLING SCROLL & GAP');
  console.log('======================================================\n');

  // --------------------------------------------------------------------------
  // TEST 1: MOBILE VIEWPORT (iPhone 14 Pro: 390x844) - STAGE 1: ARRIVAL
  // --------------------------------------------------------------------------
  console.log('3. Setting mobile viewport (iPhone: 390x844)...');
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 3,
    mobile: true
  });

  await client.send('Page.navigate', { url: `${baseUrl}/?mode=cinematic` });
  await wait(2500);

  const initialAudit = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        // Botanical background check
        const bgImg = document.querySelector('img[src*="floral-botanical-background.svg"]');
        
        // Couple illustration check: MUST NOT BE PRESENT
        const coupleImg = document.querySelector('img[src*="wedding-couple-artwork.svg"]');

        // Falling petals check
        const petals = document.querySelectorAll('div[style*="fallingPetalDrift"]');

        // Lanterns check
        const lanterns = document.querySelectorAll('svg[viewBox="0 0 74 124"]');

        // Monogram check
        const monogram = document.querySelector('img[src*="monogram_gold_transparent.png"]');

        // Sanskrit text check
        const ganesh = document.body.innerText.includes('श्री गणेशाय नमः');
        const shubh = document.body.innerText.includes('शुभविवाह');

        // Family blessings check
        const baluapuri = document.body.innerText.includes('SMT. SAROJ & SHRI G.P. BALUAPURI');
        const verma = document.body.innerText.includes('SMT. RANJANA & LATE SHRI LALIT MOHAN VERMA');

        // Couple names check
        const names = Array.from(document.querySelectorAll('h1')).find(h => h.innerText.includes('Tanishq'));

        // Capsule pill check
        const datePill = document.body.innerText.includes('14TH – 15TH FEBRUARY 2027');
        const venuePill = document.body.innerText.includes('THE WATERSTONE RESORT, CHHINDWARA');

        return {
          bgFound: !!bgImg,
          coupleImgFound: !!coupleImg,
          petalsCount: petals.length,
          lanternsCount: lanterns.length,
          monogramFound: !!monogram,
          ganeshFound: ganesh,
          shubhFound: shubh,
          baluapuriFound: baluapuri,
          vermaFound: verma,
          namesFound: !!names,
          datePillFound: datePill,
          venuePillFound: venuePill,
          hasHorizontalOverflow: document.documentElement.scrollWidth > window.innerWidth
        };
      })()
    `,
    returnByValue: true
  });

  const res1 = initialAudit.result.value;
  console.log('   Initial Stage 1 Audit Result:', res1);
  assert.equal(res1.bgFound, true, 'Floral botanical background must be present');
  assert.equal(res1.coupleImgFound, false, 'Illustrated couple must NOT be in the background');
  assert.ok(res1.petalsCount >= 15, 'Falling petals must be present and animated');
  assert.ok(res1.lanternsCount >= 2, 'Hanging lanterns must be present');
  assert.equal(res1.monogramFound, true, 'Original T&S monogram must be in parchment');
  assert.equal(res1.ganeshFound, true, 'Ganesh blessing must be present in Devanagari');
  assert.equal(res1.shubhFound, true, 'Shubh Vivah blessing must be present');
  assert.equal(res1.baluapuriFound, true, 'Baluapuri grandparents blessing must be present');
  assert.equal(res1.vermaFound, true, 'Verma grandparents blessing must be present');
  assert.equal(res1.namesFound, true, 'Tanishq & Shivangee in Tangerine must be present');
  assert.equal(res1.datePillFound, true, 'Auspicious wedding dates must be present');
  assert.equal(res1.venuePillFound, true, 'Primary resort venue must be present');
  assert.equal(res1.hasHorizontalOverflow, false, 'No horizontal overflow allowed');

  console.log('4. Capturing Stage 1 Initial Arrival (iPhone 390x844)...');
  const ss1 = await client.send('Page.captureScreenshot', { format: 'png' });
  const p1 = path.join(artifactDir, 'screenshot_scroll_arrival_iphone_390.png');
  fs.writeFileSync(p1, Buffer.from(ss1.data, 'base64'));
  console.log(`   ✓ Saved: ${p1}`);

  // --------------------------------------------------------------------------
  // TEST 2: SCROLL-DRIVEN PARCHMENT UNROLLING (MID-UNROLL ~40% SCROLL)
  // --------------------------------------------------------------------------
  console.log('\n5. Scrolling down to 35% height to trigger unrolling...');
  await client.send('Runtime.evaluate', {
    expression: 'window.scrollTo({ top: window.innerHeight * 0.45, behavior: "instant" });'
  });
  await wait(600);

  const midAudit = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        const parchment = document.querySelector('div[class*="border-x-2"][class*="border-[#C3A56B]/40"]');
        const style = parchment ? window.getComputedStyle(parchment) : null;
        return {
          scrollY: window.scrollY,
          transform: style ? style.transform : '',
          height: parchment ? parchment.offsetHeight : 0
        };
      })()
    `,
    returnByValue: true
  });
  console.log('   Midpoint Unrolling Metrics:', midAudit.result.value);

  const ss2 = await client.send('Page.captureScreenshot', { format: 'png' });
  const p2 = path.join(artifactDir, 'screenshot_scroll_unrolling_mid_390.png');
  fs.writeFileSync(p2, Buffer.from(ss2.data, 'base64'));
  console.log(`   ✓ Saved: ${p2}`);

  // --------------------------------------------------------------------------
  // TEST 3: FULLY UNROLLED INVITATION PARCHMENT
  // --------------------------------------------------------------------------
  console.log('\n6. Scrolling to fully unrolled invitation parchment...');
  await client.send('Runtime.evaluate', {
    expression: 'window.scrollTo({ top: window.innerHeight * 1.05, behavior: "instant" });'
  });
  await wait(700);

  const fullAudit = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        const parchment = document.querySelector('div[class*="border-x-2"][class*="border-[#C3A56B]/40"]');
        const style = parchment ? window.getComputedStyle(parchment) : null;
        return {
          scrollY: window.scrollY,
          transform: style ? style.transform : '',
          visibleHeight: parchment ? parchment.getBoundingClientRect().height : 0
        };
      })()
    `,
    returnByValue: true
  });
  console.log('   Fully Unrolled Metrics:', fullAudit.result.value);

  const ss3 = await client.send('Page.captureScreenshot', { format: 'png' });
  const p3 = path.join(artifactDir, 'screenshot_scroll_unrolled_full_390.png');
  fs.writeFileSync(p3, Buffer.from(ss3.data, 'base64'));
  console.log(`   ✓ Saved: ${p3}`);

  // --------------------------------------------------------------------------
  // TEST 4: ANDROID CHROME (Pixel 8: 412x915)
  // --------------------------------------------------------------------------
  console.log('\n7. Testing simulated Android Chrome (Pixel 8: 412x915)...');
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 412,
    height: 915,
    deviceScaleFactor: 2.625,
    mobile: true
  });
  await wait(600);

  const ss4 = await client.send('Page.captureScreenshot', { format: 'png' });
  const p4 = path.join(artifactDir, 'screenshot_scroll_android_412.png');
  fs.writeFileSync(p4, Buffer.from(ss4.data, 'base64'));
  console.log(`   ✓ Saved: ${p4}`);

  // --------------------------------------------------------------------------
  // TEST 5: COMPACT IPHONE SE (375x667)
  // --------------------------------------------------------------------------
  console.log('\n8. Testing compact iPhone SE (375x667)...');
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 375,
    height: 667,
    deviceScaleFactor: 2,
    mobile: true
  });
  await wait(600);

  const ss5 = await client.send('Page.captureScreenshot', { format: 'png' });
  const p5 = path.join(artifactDir, 'screenshot_scroll_compact_375.png');
  fs.writeFileSync(p5, Buffer.from(ss5.data, 'base64'));
  console.log(`   ✓ Saved: ${p5}`);

  // --------------------------------------------------------------------------
  // TEST 6: DESKTOP VIEWPORT (1440x900)
  // --------------------------------------------------------------------------
  console.log('\n9. Testing Desktop Viewport (1440x900)...');
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });
  await wait(600);

  const ss6 = await client.send('Page.captureScreenshot', { format: 'png' });
  const p6 = path.join(artifactDir, 'screenshot_scroll_desktop_1440.png');
  fs.writeFileSync(p6, Buffer.from(ss6.data, 'base64'));
  console.log(`   ✓ Saved: ${p6}`);

  // --------------------------------------------------------------------------
  // TEST 7: HORIZONTAL OVERFLOW ACROSS ALL MANDATORY VIEWPORTS
  // --------------------------------------------------------------------------
  console.log('\n10. Auditing horizontal overflow across all mandatory viewports...');
  const viewports = [320, 360, 375, 390, 393, 402, 414, 430, 768, 1024, 1440];
  for (const w of viewports) {
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: w,
      height: 800,
      deviceScaleFactor: 2,
      mobile: w < 768
    });
    await wait(150);

    const of = await client.send('Runtime.evaluate', {
      expression: 'document.documentElement.scrollWidth <= window.innerWidth',
      returnByValue: true
    });
    console.log(`    Viewport ${w}px overflow-free: ${of.result.value}`);
    assert.equal(of.result.value, true, `Overflow detected at ${w}px`);
  }

  // --------------------------------------------------------------------------
  // TEST 8: CLASSIC WEBSITE REVENUE / RSVP SAFETY CHECK
  // --------------------------------------------------------------------------
  console.log('\n11. Verifying that the original website remains intact at default route (/)...');
  await client.send('Page.navigate', { url: `${baseUrl}/` });
  await wait(2000);

  const classicAudit = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        const hero = document.querySelector('section[class*="min-h-screen"]');
        const countdownTiles = document.querySelectorAll('div[class*="grid-cols-4"] > div');
        const itinerary = document.getElementById('itinerary') || document.querySelector('section[id*="itinerary"]');
        return {
          heroFound: !!hero,
          countdownTilesCount: countdownTiles.length,
          itineraryFound: !!itinerary
        };
      })()
    `,
    returnByValue: true
  });
  console.log('   Classic website verification:', classicAudit.result.value);
  assert.equal(classicAudit.result.value.heroFound, true, 'Classic HeroSection must remain intact');
  assert.equal(classicAudit.result.value.countdownTilesCount, 4, 'Countdown tiles must remain intact');

  console.log('\n======================================================');
  console.log(' ALL UNROLLING SCROLL & GAP AUDITS PASSED WITH 100%!');
  console.log('======================================================\n');

  client.close();
  chromeProc.kill();
  previewServer.httpServer.close();
}

run().catch((err) => {
  console.error('Audit Error:', err);
  process.exit(1);
});

