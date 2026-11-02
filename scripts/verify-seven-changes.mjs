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
    previewServer = await preview({ preview: { port: 5176, host: '127.0.0.1' }, logLevel: 'silent' });
    baseUrl = 'http://127.0.0.1:5176';
  }

  console.log('Launching headless Chrome with CDP...');
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9226',
    '--no-sandbox',
    '--disable-setuid-sandbox'
  ]);

  let wsUrl = '';
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9226/json/version');
      if (res.ok) {
        const data = await res.json();
        wsUrl = data.webSocketDebuggerUrl;
        break;
      }
    } catch {
      await wait(300);
    }
  }

  const targetRes = await fetch('http://127.0.0.1:9226/json/new', { method: 'PUT' });
  const targetData = await targetRes.json();
  const client = new CDPClient(targetData.webSocketDebuggerUrl);
  await client.connect();
  await client.send('Page.enable');
  await client.send('Runtime.enable');

  console.log('\n=== VERIFYING 7 AUTHORIZED CHANGES ===\n');

  // Load opened state
  await client.send('Page.navigate', { url: `${baseUrl}/?opened=true` });
  await wait(1200);

  // ==========================================
  // CHANGE 1: Shiv Shakti Section is completely removed
  // ==========================================
  console.log('--- TEST 1: Shiv Shakti Section removal ---');
  const ch1 = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const text = document.body.innerText;
      const divineEl = document.getElementById('divine-union');
      return {
        hasDivineId: !!divineEl,
        hasShivShaktiText: text.includes('शिव और शक्ति') || text.includes('Shiv and Shakti') || text.includes('Ardhanarishvara') || text.includes('Shakti • Prakriti'),
        hasNavbarDivineLink: Array.from(document.querySelectorAll('nav button')).some(b => b.innerText.includes('Divine Union'))
      };
    })()`,
    returnByValue: true
  });
  console.log('Change 1 check:', ch1.result.value);
  assert.equal(ch1.result.value.hasDivineId, false, 'divine-union section must not exist in DOM');
  assert.equal(ch1.result.value.hasShivShaktiText, false, 'Shiv Shakti text must not exist in body');
  assert.equal(ch1.result.value.hasNavbarDivineLink, false, 'Navbar link to Divine Union must not exist');
  console.log('✓ CHANGE 1 PASSED: Entire Shiv Shakti section completely removed');

  // ==========================================
  // CHANGE 2: "Attire" replaced with "Vibe"
  // ==========================================
  console.log('\n--- TEST 2: Every event label "Attire" replaced with "Vibe" ---');
  const ch2 = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const eventCards = Array.from(document.querySelectorAll('#itinerary-events-panel .group'));
      const text = document.getElementById('itinerary').innerText;
      const vibeChips = Array.from(document.querySelectorAll('#itinerary-events-panel span')).filter(s => s.innerText.trim() === 'Vibe:');
      const attireChips = Array.from(document.querySelectorAll('#itinerary-events-panel span')).filter(s => s.innerText.trim() === 'Attire:');
      return {
        vibeCount: vibeChips.length,
        attireCount: attireChips.length,
        hasAttireInItinerary: text.includes('Attire:')
      };
    })()`,
    returnByValue: true
  });
  console.log('Change 2 check:', ch2.result.value);
  assert.ok(ch2.result.value.vibeCount > 0, 'Must have Vibe: chips rendered');
  assert.equal(ch2.result.value.attireCount, 0, 'Must have ZERO Attire: chips');
  assert.equal(ch2.result.value.hasAttireInItinerary, false, 'Itinerary section must not contain Attire:');
  console.log('✓ CHANGE 2 PASSED: Every event label "Attire" replaced with "Vibe"');

  // ==========================================
  // CHANGE 3: Sham-e-Sangeet cleaned up
  // ==========================================
  console.log('\n--- TEST 3: Sham-e-Sangeet title and quote cleanup ---');
  const ch3 = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const text = document.getElementById('itinerary').innerText;
      const sangeetTitle = Array.from(document.querySelectorAll('#itinerary-events-panel h4')).map(h => h.innerText.trim()).find(t => t.includes('Sangeet'));
      return {
        sangeetTitle,
        hasValentinesNight: text.includes("Valentine's Night") || text.includes("Valentine’s Night"),
        hasValentineQuote: text.includes('Will you be my Valentine') || text.includes('time to Disco')
      };
    })()`,
    returnByValue: true
  });
  console.log('Change 3 check:', ch3.result.value);
  assert.equal(ch3.result.value.sangeetTitle, 'Sham-e-Sangeet', 'Title must be cleanly Sham-e-Sangeet without (Valentine’s Night)');
  assert.equal(ch3.result.value.hasValentinesNight, false, 'Valentine’s Night must not appear in card');
  assert.equal(ch3.result.value.hasValentineQuote, false, 'Valentine quote must be completely removed');
  console.log('✓ CHANGE 3 PASSED: Sham-e-Sangeet title is "Sham-e-Sangeet" and quote is removed');

  // ==========================================
  // CHANGE 4: Kushwah Family -> Verma Family in Welcome section
  // ==========================================
  console.log('\n--- TEST 4: Welcome section family attribution ---');
  const ch4 = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const footerHeading = document.querySelector('footer h3');
      const familyDiv = footerHeading ? footerHeading.nextElementSibling : null;
      const familyText = familyDiv ? familyDiv.innerText.replace(/\\s+/g, ' ').trim() : '';
      return {
        familyText,
        hasBaluapuri: familyText.includes('Baluapuri Family'),
        hasVerma: familyText.includes('Verma Family'),
        hasKushwah: familyText.includes('Kushwah Family')
      };
    })()`,
    returnByValue: true
  });
  console.log('Change 4 check:', ch4.result.value);
  assert.equal(ch4.result.value.hasBaluapuri, true, 'Baluapuri Family must be in welcome attribution');
  assert.equal(ch4.result.value.hasVerma, true, 'Verma Family must be in welcome attribution');
  assert.equal(ch4.result.value.hasKushwah, false, 'Kushwah Family must NOT be in welcome attribution');
  console.log('✓ CHANGE 4 PASSED: Welcome attribution reads "Baluapuri Family & Verma Family"');

  // Verify RSVP choices are preserved (Baluapuri Family & Friends & Colleagues)
  const rsvpChoices = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const rsvpBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('RSVP'));
      if (rsvpBtn) rsvpBtn.click();
    })()`
  });
  await wait(500);

  const rsvpCheck = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const buttons = Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim());
      return {
        hasBaluapuri: buttons.includes('Baluapuri Family'),
        hasFriends: buttons.includes('Friends & Colleagues'),
        hasVerma: buttons.includes('Verma Family')
      };
    })()`,
    returnByValue: true
  });
  console.log('RSVP choices check:', rsvpCheck.result.value);
  assert.equal(rsvpCheck.result.value.hasBaluapuri, true, 'RSVP must have Baluapuri Family');
  assert.equal(rsvpCheck.result.value.hasFriends, true, 'RSVP must have Friends & Colleagues');
  assert.equal(rsvpCheck.result.value.hasVerma, false, 'RSVP must NOT have Verma Family (preserved as instructed)');
  console.log('✓ RSVP choices correctly preserved without Verma Family');

  // Close RSVP modal
  await client.send('Runtime.evaluate', {
    expression: `(() => {
      const closeBtn = document.querySelector('button[aria-label="Close modal"]') || Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Cancel') || b.querySelector('svg.lucide-x'));
      if (closeBtn) closeBtn.click();
    })()`
  });
  await wait(400);

  // ==========================================
  // CHANGE 5: "The Wedding Destination" (Singular)
  // ==========================================
  console.log('\n--- TEST 5: Destination heading is singular ---');
  const ch5 = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const venueH3 = document.querySelector('#venue-section h3');
      return {
        heading: venueH3 ? venueH3.innerText.trim() : ''
      };
    })()`,
    returnByValue: true
  });
  console.log('Change 5 check:', ch5.result.value);
  assert.equal(ch5.result.value.heading, 'The Wedding Destination', 'Heading must be singular "The Wedding Destination"');
  console.log('✓ CHANGE 5 PASSED: Heading is singular "The Wedding Destination"');

  // ==========================================
  // CHANGE 6: Subtitle without Hotel The Karan
  // ==========================================
  console.log('\n--- TEST 6: Destination subtitle without Hotel The Karan ---');
  const ch6 = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const venueSub = document.querySelector('#venue-section p');
      const text = venueSub ? venueSub.innerText.replace(/\\s+/g, ' ').trim() : '';
      const hasSecondaryTab = !!document.getElementById('tab-secondary-venue');
      return {
        subtitle: text,
        hasSecondaryTab
      };
    })()`,
    returnByValue: true
  });
  console.log('Change 6 check:', ch6.result.value);
  assert.equal(ch6.result.value.subtitle, 'The Waterstone Resort • Chhindwara, Madhya Pradesh', 'Subtitle must read "The Waterstone Resort • Chhindwara, Madhya Pradesh"');
  assert.equal(ch6.result.value.hasSecondaryTab, true, 'Secondary venue switcher tab must remain functional');
  console.log('✓ CHANGE 6 PASSED: Subtitle simplified; secondary venue option preserved');

  // ==========================================
  // CHANGE 7: Times New Roman for Numerals
  // ==========================================
  console.log('\n--- TEST 7: Times New Roman styling for numerals ---');
  const ch7 = await client.send('Runtime.evaluate', {
    expression: `(() => {
      // Check countdown font
      const countdownSpan = document.querySelector('.tabular-nums');
      const cs = countdownSpan ? window.getComputedStyle(countdownSpan).fontFamily : '';

      // Check document font-family stack includes TimesNewRomanDigits
      const bodyFont = window.getComputedStyle(document.body).fontFamily;
      const cormorantSample = document.querySelector('.font-cormorant');
      const cormorantFont = cormorantSample ? window.getComputedStyle(cormorantSample).fontFamily : '';

      return {
        countdownFont: cs,
        bodyFont,
        cormorantFont,
        hasTimesInCountdown: cs.toLowerCase().includes('times'),
        hasTimesDigitsInBody: bodyFont.toLowerCase().includes('timesnewromandigits'),
        hasTimesDigitsInCormorant: cormorantFont.toLowerCase().includes('timesnewromandigits')
      };
    })()`,
    returnByValue: true
  });
  console.log('Change 7 check:', ch7.result.value);
  assert.ok(ch7.result.value.hasTimesInCountdown, 'Countdown numerals must have Times New Roman font');
  assert.ok(ch7.result.value.hasTimesDigitsInBody, 'Body font-family must include TimesNewRomanDigits unicode range');
  assert.ok(ch7.result.value.hasTimesDigitsInCormorant, 'Cormorant headings must include TimesNewRomanDigits unicode range');
  console.log('✓ CHANGE 7 PASSED: Times New Roman numeral unicode-range & countdown styling verified');

  // ==========================================
  // VIEWPORT AUDIT & SCREENSHOTS
  // ==========================================
  console.log('\n=== AUDITING VIEWPORTS & ZERO OVERFLOW ===\n');
  const VIEWPORTS = [
    { name: 'iPhone SE (320px)', width: 320, height: 667 },
    { name: 'Galaxy / Android (360px)', width: 360, height: 740 },
    { name: 'iPhone Mini (375px)', width: 375, height: 812 },
    { name: 'iPhone 13/14/15 (390px)', width: 390, height: 844 },
    { name: 'iPhone Plus / XR (414px)', width: 414, height: 896 },
    { name: 'iPhone Pro Max (430px)', width: 430, height: 932 },
    { name: 'Tablet (768px)', width: 768, height: 1024 },
    { name: 'Small Laptop (1024px)', width: 1024, height: 768 },
    { name: 'Desktop (1440px)', width: 1440, height: 900 },
  ];

  for (const vp of VIEWPORTS) {
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: vp.width < 1000 ? 2 : 1,
      mobile: vp.width < 1000
    });
    await wait(400);

    const overflowCheck = await client.send('Runtime.evaluate', {
      expression: `(() => {
        return {
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: window.innerWidth,
          hasHorizontalScroll: document.documentElement.scrollWidth > window.innerWidth
        };
      })()`,
      returnByValue: true
    });

    console.log(`Viewport ${vp.name}: scrollWidth=${overflowCheck.result.value.scrollWidth}, clientWidth=${overflowCheck.result.value.clientWidth}`);
    assert.equal(overflowCheck.result.value.hasHorizontalScroll, false, `No horizontal scroll allowed at ${vp.width}px`);

    if (vp.width === 375) {
      // 1. Capture Itinerary (Changes 2 & 3)
      await client.send('Runtime.evaluate', { expression: `document.getElementById('itinerary').scrollIntoView({ behavior: 'instant' })` });
      await wait(400);
      const s1 = await client.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(artifactDir, 'screenshot_refinement_itinerary_375.png'), Buffer.from(s1.data, 'base64'));

      // 2. Capture Destination (Changes 5 & 6)
      await client.send('Runtime.evaluate', { expression: `document.getElementById('venue-section').scrollIntoView({ behavior: 'instant' })` });
      await wait(400);
      const s2 = await client.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(artifactDir, 'screenshot_refinement_destination_375.png'), Buffer.from(s2.data, 'base64'));

      // 3. Capture Welcome Footer (Change 4)
      await client.send('Runtime.evaluate', { expression: `document.querySelector('footer').scrollIntoView({ behavior: 'instant' })` });
      await wait(400);
      const s3 = await client.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(artifactDir, 'screenshot_refinement_welcome_375.png'), Buffer.from(s3.data, 'base64'));
      console.log('Saved 375px screenshots to artifact directory');
    }

    if (vp.width === 1440) {
      await client.send('Runtime.evaluate', { expression: `window.scrollTo(0, 0)` });
      await wait(400);
      const d1 = await client.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(artifactDir, 'screenshot_refinement_desktop_1440.png'), Buffer.from(d1.data, 'base64'));
      console.log('Saved 1440px desktop screenshot to artifact directory');
    }
  }

  client.close();
  chromeProc.kill();
  if (previewServer) {
    previewServer.httpServer.close();
  }
  console.log('\n=== ALL 7 CHANGES AND ALL 9 VIEWPORTS VERIFIED WITH 100% SUCCESS! ===\n');
}

run().catch((e) => {
  console.error('Test execution failed:', e);
  process.exit(1);
});
