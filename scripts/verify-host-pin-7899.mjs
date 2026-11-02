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
  const targetUrl = 'https://tanishqwedsshivangee.vercel.app';
  console.log('Testing live host login on:', targetUrl);

  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9225',
    '--no-sandbox',
    '--disable-setuid-sandbox'
  ]);

  let wsUrl = '';
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9225/json/version');
      if (res.ok) {
        const data = await res.json();
        wsUrl = data.webSocketDebuggerUrl;
        break;
      }
    } catch {
      await wait(300);
    }
  }

  const targetRes = await fetch('http://127.0.0.1:9225/json/new', { method: 'PUT' });
  const targetData = await targetRes.json();
  const client = new CDPClient(targetData.webSocketDebuggerUrl);
  await client.connect();
  await client.send('Page.enable');
  await client.send('Runtime.enable');

  await client.send('Page.navigate', { url: `${targetUrl}/?opened=true` });
  await wait(1200);

  // 1. Click Family Host Login in footer
  console.log('Opening Family Host Login modal...');
  const openModal = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const loginBtn = document.querySelector('button[title="Family Host Login"]');
      if (loginBtn) {
        loginBtn.click();
        return true;
      }
      return false;
    })()`
  });
  assert.equal(openModal.result.value, true, 'Host login button in footer must be clicked');
  await wait(600);

  // 2. Type 7899 into the password field
  console.log('Entering PIN 7899...');
  const inputPin = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const input = document.querySelector('input[type="password"]');
      if (!input) return false;
      // Set value and dispatch input event so React state updates
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      nativeInputValueSetter.call(input, '7899');
      input.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    })()`
  });
  assert.equal(inputPin.result.value, true, 'Password input must receive 7899');
  await wait(400);

  // 3. Verify submit button is enabled and click it
  console.log('Submitting PIN 7899...');
  const submitResult = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const btn = document.querySelector('form button[type="submit"]');
      if (!btn) return { found: false };
      const disabled = btn.disabled;
      btn.click();
      return { found: true, disabled };
    })()`,
    returnByValue: true
  });
  console.log('Submit button status:', submitResult.result.value);
  assert.equal(submitResult.result.value.found, true, 'Submit button must be found');
  assert.equal(submitResult.result.value.disabled, false, 'Submit button must NOT be disabled for 4-digit PIN');
  await wait(1500);

  // 4. Verify dashboard is unlocked
  console.log('Verifying host dashboard is unlocked...');
  const dashboardStatus = await client.send('Runtime.evaluate', {
    expression: `(() => {
      const text = document.body.innerText;
      const isUnlocked = text.includes('Host Dashboard') || text.includes('Guest Directory') || text.includes('Analytics') || text.includes('Cloud Telemetry');
      const hasError = text.includes('Incorrect host PIN') || text.includes('Incorrect PIN');
      return { isUnlocked, hasError };
    })()`,
    returnByValue: true
  });
  console.log('Dashboard unlocked result:', dashboardStatus.result.value);
  assert.equal(dashboardStatus.result.value.hasError, false, 'Should have no PIN error');
  assert.equal(dashboardStatus.result.value.isUnlocked, true, 'Dashboard must be unlocked with PIN 7899');
  console.log('✓ Successfully verified live host login with password 7899!');

  client.close();
  chromeProc.kill();
}

run().catch((e) => {
  console.error('Host PIN verification failed:', e);
  process.exit(1);
});

