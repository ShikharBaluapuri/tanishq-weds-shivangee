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
    port = 3007;
    previewServer = await preview({ preview: { port: 3007, host: '127.0.0.1' }, logLevel: 'silent' });
  }
  port = previewServer.config.preview.port;
  const baseUrl = `http://127.0.0.1:${port}`;
  console.log(`✓ Preview running at: ${baseUrl}/?mode=cinematic`);

  console.log('2. Launching Headless Chrome CDP for Cinematic Refinement Audit...');
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9285',
    '--no-sandbox'
  ]);

  let wsUrl = '';
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9285/json/version');
      if (res.ok) {
        const data = await res.json();
        wsUrl = data.webSocketDebuggerUrl;
        break;
      }
    } catch {
      await wait(300);
    }
  }

  const targetRes = await fetch('http://127.0.0.1:9285/json/new', { method: 'PUT' });
  const targetData = await targetRes.json();
  const client = new CDPClient(targetData.webSocketDebuggerUrl);
  await client.connect();
  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('DOM.enable');

  console.log('\n======================================================');
  console.log(' AUDITING CINEMATIC OPENING & TOP-DOWN UNROLLING');
  console.log('======================================================\n');

  // --------------------------------------------------------------------------
  // TEST 1: MOBILE VIEWPORT (iPhone 14 Pro: 390x844) - OPENING HERO AUDIT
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

  const openingAudit = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        // Artwork check: original couple artwork must be present
        const coupleArtwork = document.querySelector('img[src*="wedding-couple-artwork.svg"]');

        // Text check in the opening section (first 100vh)
        const heroSection = document.querySelector('div[class*="min-h-[100dvh]"]');
        const heroText = heroSection ? heroSection.innerText : '';

        // Must contain full names
        const hasTanishqBaluapuri = heroText.includes('Tanishq Baluapuri');
        const hasShivangeeKushwah = heroText.includes('Shivangee Kushwah');

        // Must NOT contain removed opening text
        const hasInvitationOf = heroText.toLowerCase().includes('invitation of');
        const hasDateInOpening = heroText.includes('14TH') || heroText.includes('14th');
        const hasLocationInOpening = heroText.toLowerCase().includes('chhindwara');
        const hasScrollHint = heroText.toLowerCase().includes('scroll to');

        // Falling petals count
        const petals = document.querySelectorAll('div[style*="fallingPetalDrift"]');

        // Hanging lanterns count
        const lanterns = document.querySelectorAll('svg[viewBox="0 0 74 124"]');

        return {
          coupleArtworkFound: !!coupleArtwork,
          hasTanishqBaluapuri,
          hasShivangeeKushwah,
          hasInvitationOf,
          hasDateInOpening,
          hasLocationInOpening,
          hasScrollHint,
          petalsCount: petals.length,
          lanternsCount: lanterns.length,
          heroTextSample: heroText.replace(/\\s+/g, ' ').trim()
        };
      })()
    `,
    returnByValue: true
  });

  const res1 = openingAudit.result.value;
  console.log('   Opening Hero Audit Result:', res1);
  assert.equal(res1.coupleArtworkFound, true, 'Original couple vector artwork MUST be restored');
  assert.equal(res1.hasTanishqBaluapuri, true, 'Full name Tanishq Baluapuri must be displayed');
  assert.equal(res1.hasShivangeeKushwah, true, 'Full name Shivangee Kushwah must be displayed');
  assert.equal(res1.hasInvitationOf, false, 'The Wedding Invitation of must be REMOVED from opening');
  assert.equal(res1.hasDateInOpening, false, 'Date line must be REMOVED from opening');
  assert.equal(res1.hasLocationInOpening, false, 'Location must be REMOVED from opening');
  assert.equal(res1.hasScrollHint, false, 'Scroll to unroll text must be REMOVED from opening');
  assert.ok(res1.petalsCount >= 18, 'Falling petals must be present and animated');
  assert.ok(res1.lanternsCount >= 2, 'Hanging lanterns must be present');

  console.log('4. Capturing Opening Hero Screenshot (iPhone 390x844)...');
  const ss1 = await client.send('Page.captureScreenshot', { format: 'png' });
  const p1 = path.join(artifactDir, 'screenshot_opening_refinement_iphone_390.png');
  fs.writeFileSync(p1, Buffer.from(ss1.data, 'base64'));
  console.log(`   ✓ Saved: ${p1}`);

  // --------------------------------------------------------------------------
  // TEST 2: MID-POINT TOP-DOWN UNROLLING (SCROLL 500PX)
  // --------------------------------------------------------------------------
  console.log('\n5. Scrolling down 450px to observe top-down unrolling...');
  await client.send('Runtime.evaluate', {
    expression: 'window.scrollTo({ top: 450, behavior: "instant" });'
  });
  await wait(600);

  const midAudit = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        const paperMask = document.querySelector('div[style*="clip-path"]');
        const clipStyle = paperMask ? paperMask.style.clipPath : '';
        const h2 = document.querySelector('h2');
        const h2Style = h2 ? window.getComputedStyle(h2) : null;
        return {
          scrollY: window.scrollY,
          clipPath: clipStyle,
          h2FontFamily: h2Style ? h2Style.fontFamily : '',
          h2Transform: h2Style ? h2Style.transform : ''
        };
      })()
    `,
    returnByValue: true
  });
  console.log('   Midpoint Unrolling Audit:', midAudit.result.value);
  assert.notEqual(midAudit.result.value.h2Transform, 'matrix(1, 0, 0, 0, 0, 0)', 'Text must NOT be stretched with scaleY');

  const ss2 = await client.send('Page.captureScreenshot', { format: 'png' });
  const p2 = path.join(artifactDir, 'screenshot_parchment_unrolling_midpoint_390.png');
  fs.writeFileSync(p2, Buffer.from(ss2.data, 'base64'));
  console.log(`   ✓ Saved: ${p2}`);

  // --------------------------------------------------------------------------
  // TEST 3: FULLY UNROLLED PARCHMENT INVITATION
  // --------------------------------------------------------------------------
  console.log('\n6. Scrolling to fully unrolled invitation parchment (1050px)...');
  await client.send('Runtime.evaluate', {
    expression: 'window.scrollTo({ top: 1050, behavior: "instant" });'
  });
  await wait(700);

  const fullAudit = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        const monogram = document.querySelector('img[src*="monogram_gold_transparent.png"]');
        const ganesh = document.body.innerText.includes('श्री गणेशाय नमः');
        const shubh = document.body.innerText.includes('शुभविवाह');
        const baluapuri = document.body.innerText.includes('SMT. SAROJ & SHRI G.P. BALUAPURI');
        const verma = document.body.innerText.includes('SMT. RANJANA & LATE SHRI LALIT MOHAN VERMA');
        const names = document.body.innerText.includes('Tanishq') && document.body.innerText.includes('Shivangee');
        const parents = document.body.innerText.includes('DR. NIDHI') && document.body.innerText.includes('MRS. SHWETA');
        const datePill = document.body.innerText.includes('14TH – 15TH FEBRUARY 2027');
        const venuePill = document.body.innerText.includes('THE WATERSTONE RESORT, CHHINDWARA');

        return {
          monogramFound: !!monogram,
          ganeshFound: ganesh,
          shubhFound: shubh,
          baluapuriFound: baluapuri,
          vermaFound: verma,
          namesFound: names,
          parentsFound: parents,
          datePillFound: datePill,
          venuePillFound: venuePill
        };
      })()
    `,
    returnByValue: true
  });
  console.log('   Fully Unrolled Invitation Content Audit:', fullAudit.result.value);
  assert.equal(fullAudit.result.value.monogramFound, true, 'Monogram must be present');
  assert.equal(fullAudit.result.value.ganeshFound, true, 'Ganesh blessing must be present');
  assert.equal(fullAudit.result.value.shubhFound, true, 'Shubh Vivah must be present');
  assert.equal(fullAudit.result.value.baluapuriFound, true, 'Baluapuri blessings must be present');
  assert.equal(fullAudit.result.value.vermaFound, true, 'Verma blessings must be present');
  assert.equal(fullAudit.result.value.namesFound, true, 'Couple names must be present in scroll');
  assert.equal(fullAudit.result.value.parentsFound, true, 'Parents lineage must be present');
  assert.equal(fullAudit.result.value.datePillFound, true, 'Date capsule pill must be present');
  assert.equal(fullAudit.result.value.venuePillFound, true, 'Venue capsule pill must be present');

  const ss3 = await client.send('Page.captureScreenshot', { format: 'png' });
  const p3 = path.join(artifactDir, 'screenshot_parchment_fully_unrolled_390.png');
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
  await client.send('Runtime.evaluate', { expression: 'window.scrollTo({ top: 0, behavior: "instant" });' });
  await wait(600);

  const ss4 = await client.send('Page.captureScreenshot', { format: 'png' });
  const p4 = path.join(artifactDir, 'screenshot_opening_android_412.png');
  fs.writeFileSync(p4, Buffer.from(ss4.data, 'base64'));
  console.log(`   ✓ Saved: ${p4}`);

  // Scroll to unrolled parchment on Android
  await client.send('Runtime.evaluate', { expression: 'window.scrollTo({ top: 1000, behavior: "instant" });' });
  await wait(600);
  const ss4b = await client.send('Page.captureScreenshot', { format: 'png' });
  const p4b = path.join(artifactDir, 'screenshot_parchment_android_412.png');
  fs.writeFileSync(p4b, Buffer.from(ss4b.data, 'base64'));
  console.log(`   ✓ Saved: ${p4b}`);

  // --------------------------------------------------------------------------
  // TEST 5: DESKTOP VIEWPORT (1440x900)
  // --------------------------------------------------------------------------
  console.log('\n8. Testing Desktop Viewport (1440x900)...');
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });
  await client.send('Runtime.evaluate', { expression: 'window.scrollTo({ top: 0, behavior: "instant" });' });
  await wait(600);

  const ss5 = await client.send('Page.captureScreenshot', { format: 'png' });
  const p5 = path.join(artifactDir, 'screenshot_opening_desktop_1440.png');
  fs.writeFileSync(p5, Buffer.from(ss5.data, 'base64'));
  console.log(`   ✓ Saved: ${p5}`);

  // --------------------------------------------------------------------------
  // TEST 6: HORIZONTAL OVERFLOW ACROSS ALL MANDATORY VIEWPORTS
  // --------------------------------------------------------------------------
  console.log('\n9. Auditing horizontal overflow across all mandatory viewports...');
  const viewports = [320, 360, 375, 390, 393, 402, 414, 430, 768, 1024, 1440];
  for (const w of viewports) {
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: w,
      height: 800,
      deviceScaleFactor: 2,
      mobile: w < 768
    });
    await wait(120);

    const of = await client.send('Runtime.evaluate', {
      expression: 'document.documentElement.scrollWidth <= window.innerWidth',
      returnByValue: true
    });
    console.log(`    Viewport ${w}px overflow-free: ${of.result.value}`);
    assert.equal(of.result.value, true, `Overflow detected at ${w}px`);
  }

  // --------------------------------------------------------------------------
  // TEST 7: CLASSIC WEBSITE REVENUE / RSVP SAFETY CHECK
  // --------------------------------------------------------------------------
  console.log('\n10. Verifying that the original website remains intact at default route (/)...');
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
  console.log(' ALL CINEMATIC REFINEMENT & UNROLLING AUDITS PASSED!');
  console.log('======================================================\n');

  client.close();
  chromeProc.kill();
  previewServer.httpServer.close();
}

run().catch((err) => {
  console.error('Audit Error:', err);
  process.exit(1);
});

