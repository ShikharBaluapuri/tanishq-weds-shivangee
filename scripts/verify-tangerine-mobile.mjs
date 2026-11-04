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
    console.log('Starting preview server on port 5179...');
    previewServer = await preview({ preview: { port: 5179, host: '127.0.0.1' }, logLevel: 'silent' });
    baseUrl = 'http://127.0.0.1:5179';
  }

  console.log('Launching headless Chrome with CDP...');
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9230',
    '--no-sandbox',
    '--disable-setuid-sandbox'
  ]);

  let wsUrl = '';
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9230/json/version');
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

  const targetRes = await fetch('http://127.0.0.1:9230/json/new', { method: 'PUT' });
  const targetData = await targetRes.json();
  const client = new CDPClient(targetData.webSocketDebuggerUrl);
  await client.connect();
  await client.send('Page.enable');
  await client.send('Runtime.enable');

  console.log('\n=== AUDITING THREE ENHANCEMENTS ===\n');

  // ==========================================
  // TEST 1: Tangerine Font on Location A (Envelope Screen)
  // ==========================================
  console.log('--- TEST 1A: Tangerine Font on Envelope Preloader ---');
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 375,
    height: 812,
    deviceScaleFactor: 2,
    mobile: true
  });
  await client.send('Page.navigate', { url: `${baseUrl}/` });
  await wait(2200);

  const locA = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const h1 = document.querySelector('h1');
      if (!h1) return { found: false };
      const comp = window.getComputedStyle(h1);
      return {
        found: true,
        text: h1.innerText,
        styleFont: h1.style.fontFamily,
        compFont: comp.fontFamily,
        compWeight: comp.fontWeight,
        fontSize: comp.fontSize,
        hasTangerine: h1.style.fontFamily.includes('Tangerine') || comp.fontFamily.includes('Tangerine'),
        hasShivangee: h1.innerText.includes('Shivangee'),
        hasTanishq: h1.innerText.includes('Tanishq')
      };
    })()`,
    returnByValue: true
  });

  console.log('Envelope Location A Check:', locA.result.value);
  assert.equal(locA.result.value.hasTangerine, true, 'Location A must use Tangerine font');
  assert.equal(locA.result.value.hasShivangee, true, 'Must display Shivangee');
  assert.equal(locA.result.value.hasTanishq, true, 'Must display Tanishq');

  // Save screenshot of Location A (Envelope page with Tangerine)
  const screenA = await client.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'screenshot_tangerine_envelope_375.png'), Buffer.from(screenA.data, 'base64'));
  console.log('✓ Saved screenshot_tangerine_envelope_375.png');

  // ==========================================
  // TEST 1B & 1C: Interior Hero & Navbar with Tangerine
  // ==========================================
  console.log('\n--- TEST 1B & 1C: Tangerine Font on Interior Hero and Mobile Header ---');
  await client.send('Page.navigate', { url: `${baseUrl}/?opened=true` });
  await wait(2200);

  const locB_C = await client.send('Runtime.evaluate', {
    expression: `(() => {
      // Navbar header check
      const navSpan = document.querySelector('header nav button span');
      const navComp = navSpan ? window.getComputedStyle(navSpan) : null;

      // Hero h2 check
      const h2s = Array.from(document.querySelectorAll('h2'));
      const heroH2 = h2s.find(h => h.innerText.includes('Tanishq') && h.innerText.includes('Shivangee'));
      const heroComp = heroH2 ? window.getComputedStyle(heroH2) : null;

      return {
        nav: {
          found: !!navSpan,
          text: navSpan ? navSpan.innerText : null,
          hasTangerine: navSpan ? (navSpan.style.fontFamily.includes('Tangerine') || navComp.fontFamily.includes('Tangerine')) : false,
          fontWeight: navComp ? navComp.fontWeight : null
        },
        hero: {
          found: !!heroH2,
          text: heroH2 ? heroH2.innerText : null,
          hasTangerine: heroH2 ? (heroH2.style.fontFamily.includes('Tangerine') || heroComp.fontFamily.includes('Tangerine')) : false,
          fontWeight: heroComp ? heroComp.fontWeight : null
        }
      };
    })()`,
    returnByValue: true
  });

  console.log('Navbar Header Check:', locB_C.result.value.nav);
  console.log('Hero Section Check:', locB_C.result.value.hero);
  assert.equal(locB_C.result.value.nav.hasTangerine, true, 'Navbar header must use Tangerine');
  assert.equal(locB_C.result.value.hero.hasTangerine, true, 'Hero section must use Tangerine');

  // Save screenshot of Mobile Header & Hero with Tangerine
  const screenB = await client.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'screenshot_tangerine_hero_mobile_375.png'), Buffer.from(screenB.data, 'base64'));
  console.log('✓ Saved screenshot_tangerine_hero_mobile_375.png');

  // ==========================================
  // TEST 2: Music Button Positioning vs Mobile Bottom Nav
  // ==========================================
  console.log('\n--- TEST 2: Music Control Positioning Above Mobile Bottom Nav ---');
  const musicPos = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const musicBtn = document.querySelector('button[aria-label*="Wedding Music"]');
      const bottomNav = document.querySelector('nav[aria-label="Mobile Navigation Dock"]');
      if (!musicBtn || !bottomNav) return { found: false };

      const mRect = musicBtn.getBoundingClientRect();
      const nRect = bottomNav.getBoundingClientRect();

      // Check vertical clearance: music button bottom must be above bottom nav top
      const verticalGap = nRect.top - mRect.bottom;
      const isAboveNav = mRect.bottom <= nRect.top;

      return {
        found: true,
        musicButton: {
          top: mRect.top,
          bottom: mRect.bottom,
          left: mRect.left,
          right: mRect.right,
          width: mRect.width,
          height: mRect.height
        },
        bottomNav: {
          top: nRect.top,
          bottom: nRect.bottom,
          left: nRect.left,
          right: nRect.right,
          width: nRect.width,
          height: nRect.height
        },
        verticalGapPixels: verticalGap,
        isStrictlyAboveNav: isAboveNav,
        viewportHeight: window.innerHeight
      };
    })()`,
    returnByValue: true
  });

  console.log('Music Button vs Bottom Nav Geometry:', musicPos.result.value);
  assert.equal(musicPos.result.value.found, true, 'Both music button and bottom nav must be present on mobile');
  assert.ok(musicPos.result.value.verticalGapPixels > 0, `Music button must sit strictly above bottom nav (gap: ${musicPos.result.value.verticalGapPixels}px)`);
  assert.equal(musicPos.result.value.isStrictlyAboveNav, true, 'Music button must not collide with or be covered by bottom nav');
  console.log(`✓ CHANGE 2 PASSED: Music button safely floats ${Math.round(musicPos.result.value.verticalGapPixels)}px ABOVE the mobile bottom navigation dock!`);

  // Test toggling music button
  const toggleRes = await client.send('Runtime.evaluate', {
    expression: `(async () => {
      const btn = document.querySelector('button[aria-label*="Wedding Music"]');
      if (!btn) return { error: 'No button' };
      const beforeAria = btn.getAttribute('aria-label');
      btn.click();
      await new Promise(r => setTimeout(r, 400));
      const afterAria = btn.getAttribute('aria-label');
      return { beforeAria, afterAria };
    })()`,
    awaitPromise: true,
    returnByValue: true
  });
  console.log('Music toggle click test:', toggleRes.result.value);

  // ==========================================
  // TEST 3: Responsive Audit Across Portrait and Landscape Viewports
  // ==========================================
  console.log('\n=== AUDITING VIEWPORTS & ZERO OVERFLOW ===\n');

  const viewports = [
    // iPhone & Android portrait sizes requested
    { name: 'iPhone SE (320px)', width: 320, height: 568 },
    { name: 'Android Small (360px)', width: 360, height: 800 },
    { name: 'iPhone 12/13 Mini (375px)', width: 375, height: 812 },
    { name: 'iPhone 13/14/15 (390px)', width: 390, height: 844 },
    { name: 'iPhone 15/16 Pro (393px)', width: 393, height: 852 },
    { name: 'Pixel / Android (402px)', width: 402, height: 874 },
    { name: 'iPhone Plus / XR (414px)', width: 414, height: 896 },
    { name: 'iPhone Pro Max (430px)', width: 430, height: 932 },
    // Landscape orientations requested
    { name: 'iPhone SE Landscape (667x375)', width: 667, height: 375 },
    { name: 'iPhone 14 Landscape (844x390)', width: 844, height: 390 },
    { name: 'iPhone Pro Max Landscape (932x430)', width: 932, height: 430 },
    // Larger layouts
    { name: 'iPad / Tablet (768px)', width: 768, height: 1024 },
    { name: 'Small Laptop (1024px)', width: 1024, height: 768 },
    { name: 'Desktop High-Res (1440px)', width: 1440, height: 900 }
  ];

  for (const vp of viewports) {
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 2,
      mobile: vp.width < 1024
    });
    await wait(300);

    const overflow = await client.send('Runtime.evaluate', {
      expression: `(() => {
        const docEl = document.documentElement;
        return {
          scrollWidth: docEl.scrollWidth,
          clientWidth: docEl.clientWidth,
          hasOverflow: docEl.scrollWidth > docEl.clientWidth
        };
      })()`,
      returnByValue: true
    });

    console.log(`Viewport ${vp.name}: scrollWidth=${overflow.result.value.scrollWidth}, clientWidth=${overflow.result.value.clientWidth}`);
    assert.equal(overflow.result.value.hasOverflow, false, `Viewport ${vp.name} must not have horizontal overflow`);

    if (vp.name.includes('iPhone 14 Landscape')) {
      const screenLandscape = await client.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(artifactDir, 'screenshot_tangerine_landscape_844.png'), Buffer.from(screenLandscape.data, 'base64'));
      console.log('✓ Saved screenshot_tangerine_landscape_844.png');
    }

    if (vp.name.includes('Desktop High-Res')) {
      const screenDesktop = await client.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(artifactDir, 'screenshot_tangerine_desktop_1440.png'), Buffer.from(screenDesktop.data, 'base64'));
      console.log('✓ Saved screenshot_tangerine_desktop_1440.png');
    }
  }

  console.log('\n=== ALL 3 ENHANCEMENTS AND ALL 14 VIEWPORTS VERIFIED WITH 100% SUCCESS! ===\n');

  client.close();
  chromeProc.kill();
  if (previewServer) await previewServer.close();
}

run().catch((err) => {
  console.error('VERIFICATION FAILED:', err);
  process.exit(1);
});
