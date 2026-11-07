import { spawn } from 'child_process';

const PORT = 9242;
const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless=new',
  '--remote-debugging-port=' + PORT,
  'about:blank'
]);

setTimeout(async () => {
  const res = await fetch(`http://127.0.0.1:${PORT}/json/new`, { method: 'PUT' });
  const data = await res.json();
  const ws = new globalThis.WebSocket(data.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 1;
  function send(m, p = {}) {
    return new Promise((resolve) => {
      const curId = id++;
      const h = (e) => {
        const d = JSON.parse(e.data);
        if (d.id === curId) {
          ws.removeEventListener('message', h);
          resolve(d.result);
        }
      };
      ws.addEventListener('message', h);
      ws.send(JSON.stringify({ id: curId, method: m, params: p }));
    });
  }
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/?mode=cinematic&opened=true' });
  await new Promise((r) => setTimeout(r, 2000));

  const progressPoints = [0.77, 0.83, 0.87, 0.90, 0.93, 0.95, 0.97];
  for (const p of progressPoints) {
    const info = await send('Runtime.evaluate', {
      expression: `(() => {
        const maxScroll = document.body.scrollHeight - window.innerHeight;
        window.scrollTo({ top: ${p} * maxScroll, behavior: 'instant' });
        // Let react/framer update
        return {
          scrollY: window.scrollY,
          maxScroll,
          progress: window.scrollY / maxScroll
        };
      })()`,
      returnByValue: true
    });
    await new Promise((r) => setTimeout(r, 300));
    const transforms = await send('Runtime.evaluate', {
      expression: `(() => {
        const els = Array.from(document.querySelectorAll('[style*="rotateY"]'));
        return els.map(el => ({
          style: el.style.cssText,
          transform: window.getComputedStyle(el).transform,
          zIndex: window.getComputedStyle(el).zIndex
        }));
      })()`,
      returnByValue: true
    });
    console.log(`\n--- Target p: ${p} ---`, info.result.value);
    console.log('Transforms found:', transforms.result.value);
  }
  chrome.kill();
}, 1000);

