import http from 'http';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\Shikhar\\.gemini\\antigravity\\brain\\82dafc91-1507-4db3-8a02-cdb635762c6a';

async function waitForServer(url, timeout = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      await new Promise((resolve, reject) => {
        const req = http.get(url, (res) => {
          if (res.statusCode === 200) resolve();
          else reject(new Error('Status ' + res.statusCode));
        });
        req.on('error', reject);
        req.setTimeout(1500, () => { req.destroy(); });
      });
      return true;
    } catch {
      await new Promise((r) => { setTimeout(r, 400); });
    }
  }
  throw new Error(`Server ${url} did not become ready within ${timeout}ms`);
}

async function runTestSuite() {
  console.log('--- Starting Visual Verification Suite for Wedding Website ---');
  await waitForServer('http://127.0.0.1:3000/', 10000);
  console.log('✓ Preview server responsive on 127.0.0.1:3000');

  const port = 9225;
  const chromeProcess = spawn(CHROME_PATH, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--remote-debugging-port=' + port,
    '--window-size=390,844',
    'about:blank'
  ]);

  try {
    await waitForServer(`http://127.0.0.1:${port}/json/version`, 8000);
    const targetRes = await fetch(`http://127.0.0.1:${port}/json/new`, { method: 'PUT' });
    const targetData = await targetRes.json();
    const ws = new globalThis.WebSocket(targetData.webSocketDebuggerUrl);
    await new Promise((resolve) => { ws.addEventListener('open', resolve); });

    let msgId = 1;
    function sendCDP(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = msgId++;
        const message = JSON.stringify({ id, method, params });
        const handler = (event) => {
          try {
            const parsed = JSON.parse(event.data);
            if (parsed.id === id) {
              ws.removeEventListener('message', handler);
              if (parsed.error) reject(new Error(JSON.stringify(parsed.error)));
              else resolve(parsed.result);
            }
          } catch (err) {}
        };
        ws.addEventListener('message', handler);
        ws.send(message);
      });
    }

    await sendCDP('Page.enable');
    await sendCDP('Runtime.enable');
    await sendCDP('DOM.enable');

    // Helper to evaluate script in page
    async function evaluate(expression) {
      const res = await sendCDP('Runtime.evaluate', {
        expression,
        returnByValue: true,
        awaitPromise: true
      });
      return res.result ? res.result.value : null;
    }

    // Helper to set viewport
    async function setViewport(width, height) {
      await sendCDP('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: 2,
        mobile: width < 600
      });
    }

    // Helper to scroll and dispatch event
    async function scrollToY(y, waitMs = 1200) {
      await evaluate(`
        window.scrollTo({ top: ${y}, behavior: 'instant' });
        window.dispatchEvent(new Event('scroll'));
      `);
      await new Promise((r) => { setTimeout(r, waitMs); });
    }

    // Helper to capture viewport screenshot
    async function capture(filename) {
      const shot = await sendCDP('Page.captureScreenshot', { format: 'png' });
      const buffer = Buffer.from(shot.data, 'base64');
      const filepath = path.join(ARTIFACT_DIR, filename);
      fs.writeFileSync(filepath, buffer);
      console.log(`✓ Saved ${filename} (${buffer.length} bytes)`);
    }

    // 1. Navigate to cinematic mode
    console.log('Navigating to http://127.0.0.1:3000/?mode=cinematic ...');
    await sendCDP('Page.navigate', { url: 'http://127.0.0.1:3000/?mode=cinematic' });
    await new Promise((r) => { setTimeout(r, 2500); });

    // 2. Mobile Viewport: iPhone 14 Pro (390 x 844)
    await setViewport(390, 844);
    await new Promise((r) => { setTimeout(r, 500); });

    console.log('\n--- Capturing iPhone (390px) Scroll Milestones ---');

    // Scene 1: Opening Scene (y = 0)
    await scrollToY(0, 1000);
    await capture('screenshot_iphone_scene1_opening.png');

    // Scene 1: Names Reveal (y = 200)
    await scrollToY(200, 1200);
    await capture('screenshot_iphone_scene1_names.png');

    // Scene 1: Parchment Unrolled (y = 1800)
    await scrollToY(1800, 1400);
    await capture('screenshot_iphone_scene1_parchment.png');

    // Measure element offsets for countdown and wedding book
    const layout = await evaluate(`
      (() => {
        const cd = document.getElementById('wedding-countdown');
        const book = document.getElementById('wedding-book');
        const runway = book ? book.querySelector('.relative.w-full.h-\\\\[520vh\\\\]') || book.firstElementChild : null;
        const vh = window.innerHeight;
        return {
          countdownTop: cd ? cd.offsetTop : null,
          bookTop: book ? book.offsetTop : null,
          runwayHeight: runway ? runway.offsetHeight : 520 * vh / 100,
          vh,
          docHeight: document.documentElement.scrollHeight
        };
      })()
    `);
    console.log('Layout measurements:', layout);

    // Scene 2: Wedding Countdown
    if (layout.countdownTop !== null) {
      await scrollToY(layout.countdownTop + 40, 1400);
      await capture('screenshot_iphone_scene2_countdown.png');
    }

    // Scene 3 to 10: Wedding Book Stages
    if (layout.bookTop !== null) {
      const bt = layout.bookTop;
      const scrollableRange = layout.runwayHeight - layout.vh;
      console.log('Book runway scrollable range:', scrollableRange);

      const getScrollY = (progress) => Math.round(bt + scrollableRange * progress);

      // Scene 3: Closed Cover (progress 0.04)
      await scrollToY(getScrollY(0.04), 1400);
      await capture('screenshot_iphone_scene3_closed_cover.png');

      // Scene 4: Book Opening (progress 0.16)
      await scrollToY(getScrollY(0.16), 1400);
      await capture('screenshot_iphone_scene4_book_opening.png');

      // Scene 5: Day 1 - Jashn (progress 0.28)
      await scrollToY(getScrollY(0.28), 1400);
      await capture('screenshot_iphone_scene5_day1_jashn.png');

      // Scene 6: Day 2 - The Wedding (progress 0.54)
      await scrollToY(getScrollY(0.54), 1400);
      await capture('screenshot_iphone_scene6_day2_wedding.png');

      // Scene 7: Primary Venue (progress 0.78)
      await scrollToY(getScrollY(0.78), 1400);
      await capture('screenshot_iphone_scene7_primary_venue.png');

      // Scene 8: Secondary Venue (progress 0.94)
      await scrollToY(getScrollY(0.94), 1400);
      await capture('screenshot_iphone_scene8_secondary_venue.png');

      // Scene 9: Book Closes (progress 0.99)
      await scrollToY(getScrollY(0.99), 1400);
      await capture('screenshot_iphone_scene9_book_closed.png');
    }

    // Scene 10: Final Cover & Concierge Contact (Scrolled to bottom)
    await scrollToY(layout.docHeight - layout.vh, 1500);
    await capture('screenshot_iphone_scene10_concierge.png');

    // 3. Android Pixel 8 Viewport (412 x 915)
    console.log('\n--- Capturing Android Pixel 8 (412px) Milestones ---');
    await setViewport(412, 915);
    await new Promise((r) => { setTimeout(r, 600); });

    await scrollToY(0, 1000);
    await capture('screenshot_android_scene1_opening.png');

    if (layout.countdownTop !== null) {
      await scrollToY(layout.countdownTop + 40, 1200);
      await capture('screenshot_android_scene2_countdown.png');
    }

    if (layout.bookTop !== null) {
      const bt = layout.bookTop;
      const scrollableRange = layout.runwayHeight - 915;
      const getScrollY = (progress) => Math.round(bt + scrollableRange * progress);

      await scrollToY(getScrollY(0.28), 1200);
      await capture('screenshot_android_scene5_day1.png');
      await scrollToY(getScrollY(0.54), 1200);
      await capture('screenshot_android_scene6_day2.png');
      await scrollToY(getScrollY(0.78), 1200);
      await capture('screenshot_android_scene7_venue1.png');
    }

    // 4. Desktop Viewport (1440 x 900)
    console.log('\n--- Capturing Desktop (1440px) Milestones ---');
    await setViewport(1440, 900);
    await new Promise((r) => { setTimeout(r, 600); });

    await scrollToY(0, 1000);
    await capture('screenshot_desktop_scene1_opening.png');

    if (layout.countdownTop !== null) {
      await scrollToY(layout.countdownTop + 40, 1200);
      await capture('screenshot_desktop_scene2_countdown.png');
    }

    if (layout.bookTop !== null) {
      const bt = layout.bookTop;
      const scrollableRange = layout.runwayHeight - 900;
      const getScrollY = (progress) => Math.round(bt + scrollableRange * progress);

      await scrollToY(getScrollY(0.04), 1200);
      await capture('screenshot_desktop_scene3_cover.png');
      await scrollToY(getScrollY(0.28), 1200);
      await capture('screenshot_desktop_scene5_day1.png');
      await scrollToY(getScrollY(0.54), 1200);
      await capture('screenshot_desktop_scene6_day2.png');
      await scrollToY(getScrollY(0.78), 1200);
      await capture('screenshot_desktop_scene7_venue.png');
    }

    ws.close();
    console.log('\n✓ Visual verification suite completed successfully.');
  } finally {
    chromeProcess.kill();
  }
}

runTestSuite().catch((err) => {
  console.error('Test suite failed:', err);
  process.exit(1);
});
