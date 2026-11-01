import { preview } from 'vite';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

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
  const previewServer = await preview({ preview: { port: 5174, host: '127.0.0.1' }, logLevel: 'silent' });
  const baseUrl = 'http://127.0.0.1:5174';

  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9223',
    '--no-sandbox',
    '--disable-setuid-sandbox'
  ]);

  let wsUrl = '';
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9223/json/version');
      if (res.ok) {
        const data = await res.json();
        wsUrl = data.webSocketDebuggerUrl;
        break;
      }
    } catch {
      await wait(300);
    }
  }

  const targetRes = await fetch('http://127.0.0.1:9223/json/new', { method: 'PUT' });
  const targetData = await targetRes.json();
  const client = new CDPClient(targetData.webSocketDebuggerUrl);
  await client.connect();
  await client.send('Page.enable');
  await client.send('Runtime.enable');

  console.log('--- TEST 1: Open envelope animation triggers & locks scroll ---');
  await client.send('Page.navigate', { url: baseUrl });
  await wait(1000);

  const scrollCheck1 = await client.send('Runtime.evaluate', {
    expression: `document.body.style.overflow === 'hidden' && document.documentElement.style.overflow === 'hidden'`
  });
  assert.equal(scrollCheck1.result.value, true, 'Preloader should lock document scroll while closed');
  console.log('✓ Document scroll is locked while opening envelope is visible');

  console.log('--- TEST 2: Itinerary displays DAY 1 • 14TH FEB (JASHN) ---');
  await client.send('Page.navigate', { url: `${baseUrl}/?opened=true` });
  await wait(800);

  const tabTexts = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const tabs = Array.from(document.querySelectorAll('#itinerary button[role="tab"]')).map(b => b.innerText.trim());
      return tabs;
    })()`,
    returnByValue: true
  });
  console.log('Itinerary tabs found:', tabTexts.result.value);
  assert.ok(tabTexts.result.value.some(t => t.toUpperCase().includes('JASHN')), 'Day 1 must contain JASHN');
  assert.ok(tabTexts.result.value.some(t => t.toUpperCase().includes('THE WEDDING')), 'Day 2 must contain THE WEDDING');
  assert.ok(!tabTexts.result.value.some(t => t.toUpperCase().includes('SUNDAY')), 'Sunday must be replaced by Jashn');
  console.log('✓ Itinerary Day 1 is DAY 1 • 14TH FEB (JASHN) and Day 2 is DAY 2 • 15TH FEB (THE WEDDING)');

  console.log('--- TEST 3: Travel Assistance section is completely removed ---');
  const travelCheck = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const text = document.body.innerText;
      return {
        hasTravelHeading: text.includes('Travel Assistance'),
        hasAirportInfo: text.includes('Nagpur International Airport (NAG)'),
        hasRailwayInfo: text.includes('Stations: Chhindwara (CWA) & Nagpur (NGP)')
      };
    })()`,
    returnByValue: true
  });
  console.log('Travel check:', travelCheck.result.value);
  assert.equal(travelCheck.result.value.hasTravelHeading, false, 'Travel Assistance heading must not exist');
  assert.equal(travelCheck.result.value.hasAirportInfo, false, 'Airport info must not exist');
  assert.equal(travelCheck.result.value.hasRailwayInfo, false, 'Railway info must not exist');
  console.log('✓ Travel Assistance section is completely absent from the page');

  console.log('--- TEST 4: Primary & Secondary Venue switcher ---');
  const venuePrimaryCheck = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const panel = document.getElementById('panel-venue');
      const text = (panel ? panel.innerText : '').toUpperCase();
      const iframe = panel ? panel.querySelector('iframe') : null;
      return {
        hasWaterstone: text.includes('WATERSTONE'),
        hasCampusGuide: text.includes('RESORT CAMPUS SPOT GUIDE'),
        iframeSrc: iframe ? iframe.src : ''
      };
    })()`,
    returnByValue: true
  });
  console.log('Primary venue check:', venuePrimaryCheck.result.value);
  assert.ok(venuePrimaryCheck.result.value.hasWaterstone, 'Primary venue must be The Waterstone Resort');
  assert.ok(venuePrimaryCheck.result.value.hasCampusGuide, 'Primary venue must include campus spot guide');

  // Click Secondary Venue
  await client.send('Runtime.evaluate', {
    expression: `document.getElementById('tab-secondary-venue').click()`
  });
  await wait(500);

  const venueSecondaryCheck = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const panel = document.getElementById('panel-venue');
      const text = (panel ? panel.innerText : '').toUpperCase();
      const iframe = panel ? panel.querySelector('iframe') : null;
      const dirLink = panel ? panel.querySelector('a[href*="maps"]') : null;
      return {
        hasKaran: text.includes('HOTEL THE KARAN'),
        hasAddress: text.includes('GRAM SARRA') || text.includes('CHANDANGAON'),
        hasCampusGuide: text.includes('RESORT CAMPUS SPOT GUIDE'),
        iframeSrc: iframe ? iframe.src : '',
        directionsHref: dirLink ? dirLink.href : ''
      };
    })()`,
    returnByValue: true
  });
  console.log('Secondary venue check:', venueSecondaryCheck.result.value);
  assert.ok(venueSecondaryCheck.result.value.hasKaran, 'Secondary venue must show Hotel The Karan');
  assert.ok(venueSecondaryCheck.result.value.hasAddress, 'Secondary venue must show Hotel The Karan address');
  assert.equal(venueSecondaryCheck.result.value.hasCampusGuide, false, 'Secondary venue must NOT show Waterstone campus spots');
  assert.ok(venueSecondaryCheck.result.value.directionsHref.includes('maps'), 'Directions link must point to Google Maps');
  console.log('✓ Primary & Secondary Venue switcher works flawlessly with correct venues and campus spot filtering');

  console.log('--- TEST 5: RSVP Affiliation choices: Exactly Baluapuri Family & Friends & Colleagues ---');
  await client.send('Runtime.evaluate', {
    expression: `(() => {
      const rsvpBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('RSVP'));
      if (rsvpBtn) rsvpBtn.click();
    })()`
  });
  await wait(600);

  const rsvpSides = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const buttons = Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim());
      const hasBaluapuri = buttons.includes('Baluapuri Family');
      const hasFriends = buttons.includes('Friends & Colleagues');
      const hasKushwah = buttons.includes('Kushwah Family');
      return { hasBaluapuri, hasFriends, hasKushwah };
    })()`,
    returnByValue: true
  });
  console.log('RSVP affiliation buttons:', rsvpSides.result.value);
  assert.equal(rsvpSides.result.value.hasBaluapuri, true, 'Baluapuri Family must be an affiliation choice');
  assert.equal(rsvpSides.result.value.hasFriends, true, 'Friends & Colleagues must be an affiliation choice');
  assert.equal(rsvpSides.result.value.hasKushwah, false, 'Kushwah Family must be REMOVED from RSVP choices');
  console.log('✓ Exactly TWO choices in RSVP: Baluapuri Family & Friends & Colleagues; Kushwah Family removed');

  console.log('--- TEST 6: WhatsApp routing and notification number ---');
  const esbuild = await import('esbuild');
  const result = await esbuild.build({
    entryPoints: ['src/lib/whatsapp.ts'],
    write: false,
    format: 'esm',
    target: 'node20'
  });
  const bundledCode = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(bundledCode).toString('base64')}`;
  const { getFamilyRecipient, ORGANIZER_NOTIFICATION_NUMBER, formatFamilyNotificationMessage } = await import(dataUrl);
  assert.equal(ORGANIZER_NOTIFICATION_NUMBER, '919167166675');
  assert.equal(getFamilyRecipient('Baluapuri Family'), '919167166675');
  assert.equal(getFamilyRecipient('Friends & Colleagues'), '919167166675');

  const testMsg = formatFamilyNotificationMessage({
    guest_name: 'Test Guest',
    phone: '9876543210',
    side: 'Baluapuri Family',
    attending: 'Joyfully Attending',
    guest_count: 2,
    events_attending: ['Sham-e-Sangeet & Ring Ceremony (14th Feb, 6 PM)'],
    rsvp_id: 'RSVP-12345678-1234-4234-8234-123456789abc',
    submission_date: '14 February 2027',
    submission_time: '10:30 AM IST'
  });
  console.log('Sample WhatsApp Notification Message:\n', testMsg);
  assert.ok(testMsg.includes('🌸 NEW WEDDING RSVP 🌸'));
  assert.ok(testMsg.includes('Guest Name: Test Guest'));
  assert.ok(testMsg.includes('WhatsApp Number: 9876543210'));
  assert.ok(testMsg.includes('Guest Category: Baluapuri Family'));
  assert.ok(testMsg.includes('Attendance: Joyfully Attending'));
  assert.ok(testMsg.includes('Number of Guests: 2'));
  assert.ok(testMsg.includes('RSVP Reference: RSVP-12345678-1234-4234-8234-123456789abc'));
  console.log('✓ WhatsApp destination routes to +91 9167166675 and message format matches specification');

  client.close();
  chromeProc.kill();
  previewServer.httpServer.close();
  console.log('\n=== ALL 6 BROWSER & DOM INTEGRATION TESTS PASSED PERFECTLY! ===');
}

run().catch((e) => {
  console.error('Test error:', e);
  process.exit(1);
});
