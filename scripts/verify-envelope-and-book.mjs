import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACTS_DIR = 'C:\\Users\\Shikhar\\.gemini\\antigravity\\brain\\82dafc91-1507-4db3-8a02-cdb635762c6a';
const PORT = 9235;

async function runVerification() {
  console.log('--- Launching Headless Chrome on port ' + PORT + ' ---');
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=' + PORT,
    'about:blank'
  ]);

  await new Promise((r) => setTimeout(r, 1200));

  try {
    const res = await fetch(`http://127.0.0.1:${PORT}/json/new`, { method: 'PUT' });
    const data = await res.json();
    const ws = new globalThis.WebSocket(data.webSocketDebuggerUrl);
    await new Promise((r) => ws.addEventListener('open', r));

    let id = 1;
    function send(method, params = {}) {
      return new Promise((resolve) => {
        const curId = id++;
        const handler = (e) => {
          const p = JSON.parse(e.data);
          if (p.id === curId) {
            ws.removeEventListener('message', handler);
            resolve(p.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id: curId, method, params }));
      });
    }

    await send('Page.enable');
    await send('Runtime.enable');
    await send('DOM.enable');

    async function capture(filename, width = 390, height = 844, dpr = 2) {
      await send('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: dpr,
        mobile: width < 600
      });
      await new Promise((r) => setTimeout(r, 400));
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      const outPath = path.join(ARTIFACTS_DIR, filename);
      fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
      console.log(`Saved screenshot: ${filename} (${width}x${height})`);
      return outPath;
    }

    // ------------------------------------------------------------------------
    // TEST 1: Initial Load — Envelope Screen Displays First!
    // ------------------------------------------------------------------------
    console.log('\n[1/5] Loading root URL: http://127.0.0.1:3000/');
    await send('Page.navigate', { url: 'http://127.0.0.1:3000/' });
    await new Promise((r) => setTimeout(r, 2000));
    await capture('v2_01_envelope_initial_load_mobile.png', 390, 844);
    await capture('v2_01_envelope_initial_load_desktop.png', 1280, 800);

    // ------------------------------------------------------------------------
    // TEST 2: Envelope Click & Dissolve Directly into Story Mode
    // ------------------------------------------------------------------------
    console.log('\n[2/5] Triggering Envelope Click...');
    await send('Runtime.evaluate', {
      expression: `(() => {
        const btn = document.querySelector('button[aria-label="Open Royal Wedding Invitation"]') || document.querySelector('button');
        if (btn) btn.click();
      })()`
    });
    // Wait for flap opening animation (1000ms)
    await new Promise((r) => setTimeout(r, 1000));
    await capture('v2_02_envelope_opening_3d.png', 390, 844);

    // Wait for card rise and dissolve into Cinematic Story Mode (2500ms)
    await new Promise((r) => setTimeout(r, 2600));
    await capture('v2_03_envelope_dissolved_into_story_mode.png', 390, 844);

    // ------------------------------------------------------------------------
    // TEST 3: Verify Classic View & Clean Top Bar (NO Story Button)
    // ------------------------------------------------------------------------
    console.log('\n[3/5] Navigating to Classic View (?view=classic&opened=true)...');
    await send('Page.navigate', { url: 'http://127.0.0.1:3000/?view=classic&opened=true' });
    await new Promise((r) => setTimeout(r, 1800));
    await capture('v2_04_classic_navbar_mobile_uncrowded.png', 390, 844);
    await capture('v2_04_classic_navbar_desktop_uncrowded.png', 1280, 800);

    // Check if Story button exists in navbar
    const hasStoryInNav = await send('Runtime.evaluate', {
      expression: `(() => {
        const header = document.querySelector('header');
        if (!header) return false;
        return header.innerText.includes('Story');
      })()`,
      returnByValue: true
    });
    console.log('Is "Story" present in top header? ->', hasStoryInNav.result.value, '(Expected: false)');

    // ------------------------------------------------------------------------
    // TEST 4: Scroll into Story Mode Book Pages Redesign
    // ------------------------------------------------------------------------
    console.log('\n[4/5] Navigating to Story Mode (?mode=cinematic&opened=true)...');
    await send('Page.navigate', { url: 'http://127.0.0.1:3000/?mode=cinematic&opened=true' });
    await new Promise((r) => setTimeout(r, 2000));

    // Get runway height to precisely scroll to book milestones
    const runwayHeight = await send('Runtime.evaluate', {
      expression: `document.body.scrollHeight`,
      returnByValue: true
    });
    const H = runwayHeight.result.value;
    console.log('Story Mode Runway Height:', H);

    // Day 1 Page: progress ~0.83 (scroll to 0.83 * (H - window.innerHeight))
    async function scrollToProgress(p, label, filenameMobile, filenameDesktop) {
      console.log(`Scrolling to progress ${p} (${label})...`);
      await send('Runtime.evaluate', {
        expression: `window.scrollTo({ top: ${p} * (document.body.scrollHeight - window.innerHeight), behavior: 'instant' })`
      });
      await new Promise((r) => setTimeout(r, 600));
      await capture(filenameMobile, 390, 844);
      if (filenameDesktop) {
        await capture(filenameDesktop, 1280, 800);
      }
    }

    // Cover: progress 0.74
    await scrollToProgress(0.74, 'Gold Ganesha Book Cover', 'v2_05_book_cover_mobile.png', 'v2_05_book_cover_desktop.png');

    // Day 1 Page: progress 0.78 (Cover open, Page 1 facing forward)
    await scrollToProgress(0.78, 'Redesigned Day 1 Editorial Page', 'v2_06_day1_redesigned_mobile.png', 'v2_06_day1_redesigned_desktop.png');

    // Day 2 Page: progress 0.855 (Page 1 turned, Page 2 facing forward)
    await scrollToProgress(0.855, 'Redesigned Day 2 Editorial Page', 'v2_07_day2_redesigned_mobile.png', 'v2_07_day2_redesigned_desktop.png');

    // Primary Venue Page: progress 0.915 (Page 2 turned, Primary Venue facing forward)
    await scrollToProgress(0.915, 'Redesigned Primary Venue Editorial Page', 'v2_08_primary_venue_mobile.png', 'v2_08_primary_venue_desktop.png');

    // Secondary Venue Page: progress 0.965 (Primary Venue turned, Secondary Venue facing forward)
    await scrollToProgress(0.965, 'Redesigned Secondary Venue Editorial Page', 'v2_09_secondary_venue_mobile.png', 'v2_09_secondary_venue_desktop.png');

    // Final Keepsake Welcome: progress 0.995
    await scrollToProgress(0.995, 'Final Keepsake Welcome Card', 'v2_10_final_welcome_mobile.png', 'v2_10_final_welcome_desktop.png');

    console.log('\n[5/5] All verification captures completed successfully!');

    ws.close();
  } catch (err) {
    console.error('Verification error:', err);
  } finally {
    chrome.kill();
  }
}

runVerification();
