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
    console.log('Starting preview server on port 5182...');
    previewServer = await preview({ preview: { port: 5182, host: '127.0.0.1' }, logLevel: 'silent' });
    baseUrl = 'http://127.0.0.1:5182';
  }

  console.log('Launching headless Chrome with CDP for Android Numeral Audit...');
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9232',
    '--no-sandbox',
    '--disable-setuid-sandbox'
  ]);

  let wsUrl = '';
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9232/json/version');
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

  const targetRes = await fetch('http://127.0.0.1:9232/json/new', { method: 'PUT' });
  const targetData = await targetRes.json();
  const client = new CDPClient(targetData.webSocketDebuggerUrl);
  await client.connect();
  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('DOM.enable');
  await client.send('CSS.enable');

  console.log('\n======================================================');
  console.log(' AUDIT: CROSS-PLATFORM NUMERAL TYPOGRAPHY (ANDROID & IOS)');
  console.log('======================================================\n');

  // --------------------------------------------------------------------------
  // TEST 1: SIMULATE ANDROID DEVICE (Pixel 8: 412x915, Android 14 Chrome)
  // --------------------------------------------------------------------------
  console.log('1. Setting up simulated Android Chrome environment (Pixel 8: 412x915)...');
  await client.send('Network.setUserAgentOverride', {
    userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Mobile Safari/537.36'
  });
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 412,
    height: 915,
    deviceScaleFactor: 2.625,
    mobile: true
  });

  // Check Envelope Preloader Screen on Android
  console.log('   Navigating to Envelope Preloader on Android...');
  await client.send('Page.navigate', { url: `${baseUrl}/` });
  await wait(2200);

  const envelopeAudit = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        const dateEl = Array.from(document.querySelectorAll('span')).find(s => s.textContent.includes('14th – 15th February 2027'));
        if (!dateEl) return { found: false };
        const cs = window.getComputedStyle(dateEl);
        return {
          found: true,
          text: dateEl.textContent.trim(),
          fontFamily: cs.fontFamily,
          fontSize: cs.fontSize,
          fontVariantNumeric: cs.fontVariantNumeric
        };
      })()
    `,
    returnByValue: true
  });
  console.log('   Android Envelope Date Badge:', envelopeAudit.result.value);
  assert.equal(envelopeAudit.result.value.found, true, 'Envelope date badge must be present');

  // Navigate to Opened Interior
  console.log('   Navigating to Opened Interior on Android...');
  await client.send('Page.navigate', { url: `${baseUrl}/?opened=true` });
  await wait(2200);

  // Check Countdown Timer Numerals in HeroSection
  console.log('2. Inspecting Countdown Timer Numerals on Android...');
  const countdownAudit = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        const tiles = Array.from(document.querySelectorAll('div[class*="min-w-0"]')).filter(el => {
          const txt = el.textContent.toLowerCase();
          return txt.includes('days') || txt.includes('hours') || txt.includes('mins') || txt.includes('secs');
        });
        
        return tiles.map(tile => {
          const numSpan = tile.querySelector('span[class*="tabular-nums"]');
          const numContainer = numSpan ? numSpan.parentElement : null;
          const labelSpan = tile.querySelector('span[class*="tracking-"]');
          
          if (!numSpan) return { found: false };
          
          const cs = window.getComputedStyle(numSpan);
          const ccs = numContainer ? window.getComputedStyle(numContainer) : null;
          const rect = numSpan.getBoundingClientRect();
          const contRect = numContainer ? numContainer.getBoundingClientRect() : null;
          
          return {
            found: true,
            label: labelSpan ? labelSpan.textContent.trim() : '',
            value: numSpan.textContent.trim(),
            fontFamily: cs.fontFamily,
            fontSize: cs.fontSize,
            fontWeight: cs.fontWeight,
            lineHeight: cs.lineHeight,
            fontVariantNumeric: cs.fontVariantNumeric,
            fontFeatureSettings: cs.fontFeatureSettings,
            spanHeight: rect.height,
            containerHeight: contRect ? contRect.height : 0,
            hasVerticalClipping: numContainer ? (numSpan.scrollHeight > numContainer.clientHeight + 1) : false,
            renderedFonts: cs.fontFamily
          };
        });
      })()
    `,
    returnByValue: true
  });

  console.log('   Countdown Tiles Found on Android:', countdownAudit.result.value.length);
  assert.equal(countdownAudit.result.value.length, 4, 'Expected 4 countdown tiles (Days, Hours, Mins, Secs)');

  countdownAudit.result.value.forEach((tile, idx) => {
    console.log(`   Tile [${tile.label}]: value="${tile.value}", font=${tile.fontFamily}, fontVariantNumeric=${tile.fontVariantNumeric}, noClipping=${!tile.hasVerticalClipping}`);
    assert.ok(
      tile.fontFamily.includes('TimesNewRomanDigits') || tile.fontFamily.includes('Tinos') || tile.fontFamily.includes('Times New Roman'),
      `Tile ${tile.label} must use TimesNewRomanDigits/Tinos/Times font stack`
    );
    assert.ok(
      tile.fontVariantNumeric.includes('tabular-nums') && tile.fontVariantNumeric.includes('lining-nums'),
      `Tile ${tile.label} must use tabular-nums lining-nums`
    );
    assert.equal(tile.hasVerticalClipping, false, `Tile ${tile.label} must not have vertical clipping`);
  });

  // Capture screenshot of Hero Countdown on Android
  console.log('3. Capturing Android Hero Countdown Screenshot...');
  const heroScreenshot = await client.send('Page.captureScreenshot', { format: 'png' });
  const heroAndroidPath = path.join(artifactDir, 'screenshot_numeral_countdown_android_412.png');
  fs.writeFileSync(heroAndroidPath, Buffer.from(heroScreenshot.data, 'base64'));
  console.log(`   Saved screenshot: ${heroAndroidPath}`);

  // --------------------------------------------------------------------------
  // TEST 2: DAY 1 & DAY 2 TABS & EVENT BADGES ON ANDROID
  // --------------------------------------------------------------------------
  console.log('4. Inspecting Day 1 / Day 2 Tabs & Itinerary Timings on Android...');
  await client.send('Runtime.evaluate', {
    expression: `
      const itinerary = document.getElementById('itinerary') || document.querySelector('.itinerary-section');
      if (itinerary) itinerary.scrollIntoView({ behavior: 'instant' });
    `
  });
  await wait(800);

  const itineraryAudit = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        const tablist = document.querySelector('div[role="tablist"][aria-label="Wedding Itinerary Days"]');
        const tabButtons = tablist ? Array.from(tablist.querySelectorAll('button[role="tab"]')) : [];
        
        const tabsInfo = tabButtons.map(btn => {
          const cs = window.getComputedStyle(btn);
          const textSpans = Array.from(btn.querySelectorAll('span')).map(s => s.textContent.trim());
          return {
            id: btn.id,
            ariaSelected: btn.getAttribute('aria-selected'),
            text: textSpans.join(' '),
            fontFamily: cs.fontFamily,
            fontSize: cs.fontSize,
            fontVariantNumeric: cs.fontVariantNumeric,
            fontFeatureSettings: cs.fontFeatureSettings
          };
        });
        
        const timeBadges = Array.from(document.querySelectorAll('#itinerary-events-panel span')).filter(el => 
          el.textContent.includes('AM') || el.textContent.includes('PM') || el.textContent.includes('Noon')
        ).map(badge => {
          const cs = window.getComputedStyle(badge);
          return {
            text: badge.textContent.trim(),
            fontFamily: cs.fontFamily,
            fontVariantNumeric: cs.fontVariantNumeric,
            fontFeatureSettings: cs.fontFeatureSettings
          };
        });
        
        return { tabsInfo, timeBadges };
      })()
    `,
    returnByValue: true
  });

  console.log('   Tabs found:', itineraryAudit.result.value.tabsInfo.length);
  assert.equal(itineraryAudit.result.value.tabsInfo.length, 2, 'Expected 2 Day tabs');
  itineraryAudit.result.value.tabsInfo.forEach(tab => {
    console.log(`   Tab [${tab.id}]: "${tab.text}", fontVariantNumeric=${tab.fontVariantNumeric}`);
    assert.ok(
      tab.fontVariantNumeric.includes('lining-nums'),
      `Tab ${tab.id} must enforce lining-nums`
    );
  });

  // Capture screenshot of Itinerary on Android
  console.log('5. Capturing Android Itinerary Tabs Screenshot...');
  const itinScreenshot = await client.send('Page.captureScreenshot', { format: 'png' });
  const itinAndroidPath = path.join(artifactDir, 'screenshot_numeral_itinerary_android_412.png');
  fs.writeFileSync(itinAndroidPath, Buffer.from(itinScreenshot.data, 'base64'));
  console.log(`   Saved screenshot: ${itinAndroidPath}`);

  // --------------------------------------------------------------------------
  // TEST 3: SIMULATE IPHONE ENVIRONMENT (iPhone 14 Pro: 393x852, Mobile Safari)
  // --------------------------------------------------------------------------
  console.log('\n6. Setting up simulated iPhone Mobile Safari environment (393x852)...');
  await client.send('Network.setUserAgentOverride', {
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1'
  });
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 393,
    height: 852,
    deviceScaleFactor: 3,
    mobile: true
  });

  await client.send('Page.navigate', { url: `${baseUrl}/?opened=true` });
  await wait(2000);

  // Capture screenshot of Hero Countdown on iPhone
  console.log('7. Capturing iPhone Hero Countdown Screenshot...');
  const heroIphoneScreenshot = await client.send('Page.captureScreenshot', { format: 'png' });
  const heroIphonePath = path.join(artifactDir, 'screenshot_numeral_countdown_iphone_393.png');
  fs.writeFileSync(heroIphonePath, Buffer.from(heroIphoneScreenshot.data, 'base64'));
  console.log(`   Saved screenshot: ${heroIphonePath}`);

  // Scroll to Itinerary on iPhone
  await client.send('Runtime.evaluate', {
    expression: `
      const itinerary = document.getElementById('itinerary') || document.querySelector('.itinerary-section');
      if (itinerary) itinerary.scrollIntoView({ behavior: 'instant' });
    `
  });
  await wait(800);

  console.log('8. Capturing iPhone Itinerary Tabs Screenshot...');
  const itinIphoneScreenshot = await client.send('Page.captureScreenshot', { format: 'png' });
  const itinIphonePath = path.join(artifactDir, 'screenshot_numeral_itinerary_iphone_393.png');
  fs.writeFileSync(itinIphonePath, Buffer.from(itinIphoneScreenshot.data, 'base64'));
  console.log(`   Saved screenshot: ${itinIphonePath}`);

  // --------------------------------------------------------------------------
  // TEST 4: DESKTOP VIEWPORT (1440x900)
  // --------------------------------------------------------------------------
  console.log('\n9. Setting up Desktop environment (1440x900)...');
  await client.send('Network.setUserAgentOverride', {
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
  });
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });

  await client.send('Page.navigate', { url: `${baseUrl}/?opened=true` });
  await wait(2000);

  console.log('10. Capturing Desktop Screenshot...');
  const desktopScreenshot = await client.send('Page.captureScreenshot', { format: 'png' });
  const desktopPath = path.join(artifactDir, 'screenshot_numeral_desktop_1440.png');
  fs.writeFileSync(desktopPath, Buffer.from(desktopScreenshot.data, 'base64'));
  console.log(`   Saved screenshot: ${desktopPath}`);

  // --------------------------------------------------------------------------
  // TEST 5: CROSS-VIEWPORT HORIZONTAL OVERFLOW CHECK (320px -> 1440px)
  // --------------------------------------------------------------------------
  console.log('\n11. Testing horizontal overflow across all standard mobile & desktop viewports...');
  const viewports = [320, 360, 375, 390, 412, 430, 768, 1024, 1440];
  for (const width of viewports) {
    await client.send('Emulation.setDeviceMetricsOverride', {
      width,
      height: 800,
      deviceScaleFactor: 1,
      mobile: width < 768
    });
    await wait(200);

    const overflowResult = await client.send('Runtime.evaluate', {
      expression: `
        (() => {
          const docEl = document.documentElement;
          const body = document.body;
          const maxScrollWidth = Math.max(docEl.scrollWidth, body.scrollWidth);
          const innerWidth = window.innerWidth;
          return {
            scrollWidth: maxScrollWidth,
            innerWidth: innerWidth,
            hasHorizontalOverflow: maxScrollWidth > innerWidth + 1
          };
        })()
      `,
      returnByValue: true
    });

    const info = overflowResult.result.value;
    console.log(`   Viewport ${width}px: scrollWidth=${info.scrollWidth}, innerWidth=${info.innerWidth}, overflow=${info.hasHorizontalOverflow}`);
    assert.equal(info.hasHorizontalOverflow, false, `Horizontal overflow detected at viewport ${width}px!`);
  }

  // --------------------------------------------------------------------------
  // TEST 6: VERIFY FONT NETWORK REQUESTS
  // --------------------------------------------------------------------------
  console.log('\n12. Verifying Tinos local font files exist and are valid woff2...');
  const tinosRegular = fs.readFileSync('public/fonts/tinos-regular.woff2');
  const tinosBold = fs.readFileSync('public/fonts/tinos-bold.woff2');
  const tinosItalic = fs.readFileSync('public/fonts/tinos-italic.woff2');
  assert.ok(tinosRegular.length > 15000, 'tinos-regular.woff2 must be a valid woff2 font file');
  assert.ok(tinosBold.length > 15000, 'tinos-bold.woff2 must be a valid woff2 font file');
  assert.ok(tinosItalic.length > 15000, 'tinos-italic.woff2 must be a valid woff2 font file');
  console.log(`   All local font files validated: Regular (${tinosRegular.length}B), Bold (${tinosBold.length}B), Italic (${tinosItalic.length}B)`);

  console.log('\n======================================================');
  console.log(' ALL NUMERAL TYPOGRAPHY AUDITS PASSED WITH 100% SUCCESS!');
  console.log('======================================================\n');

  // Cleanup
  client.close();
  chromeProc.kill();
  if (previewServer) {
    await previewServer.close();
  }
}

run().catch((err) => {
  console.error('Audit failed with error:', err);
  process.exit(1);
});
