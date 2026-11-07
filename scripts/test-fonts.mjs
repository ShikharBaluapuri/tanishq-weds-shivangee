import puppeteer from 'puppeteer-core';

async function main() {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 900, height: 700 });
  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Allura&family=Cormorant+Garamond:ital,wght@1,400&family=Great+Vibes&family=Pinyon+Script&family=Tangerine:wght@700&display=swap" rel="stylesheet">
      <style>
        body { background: #F5F0E5; padding: 40px; }
        .row { margin-bottom: 30px; }
        .label { font-family: sans-serif; font-size: 14px; color: #666; margin-bottom: 4px; }
        .text { font-size: 50px; color: #2C3E34; }
        .amp { font-family: 'Cormorant Garamond', serif; font-style: italic; color: #C3A56B; font-size: 36px; margin: 0 12px; }
      </style>
    </head>
    <body>
      <div class="row"><div class="label">1. Alex Brush</div><div class="text" style="font-family: 'Alex Brush', cursive;">Tanishq<span class="amp">&</span>Shivangee</div></div>
      <div class="row"><div class="label">2. Allura</div><div class="text" style="font-family: 'Allura', cursive;">Tanishq<span class="amp">&</span>Shivangee</div></div>
      <div class="row"><div class="label">3. Great Vibes</div><div class="text" style="font-family: 'Great Vibes', cursive;">Tanishq<span class="amp">&</span>Shivangee</div></div>
      <div class="row"><div class="label">4. Pinyon Script</div><div class="text" style="font-family: 'Pinyon Script', cursive;">Tanishq<span class="amp">&</span>Shivangee</div></div>
      <div class="row"><div class="label">5. Tangerine</div><div class="text" style="font-family: 'Tangerine', cursive; font-weight: bold; font-size: 64px;">Tanishq<span class="amp">&</span>Shivangee</div></div>
    </body>
    </html>
  `);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: 'scripts/font_comparison_test.png' });
  await browser.close();
  console.log('Saved scripts/font_comparison_test.png');
}

main().catch(console.error);

