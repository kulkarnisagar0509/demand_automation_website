import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
const errs = [];
for (const [w, h] of [[1920, 1080], [1440, 900], [1366, 768], [1024, 768], [768, 1024], [390, 844], [360, 740]]) {
  const p = await b.newPage();
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  p.on('response', (r) => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
  await p.setViewport({ width: w, height: h, isMobile: w < 768, hasTouch: w < 768 });
  await p.goto((process.argv[2] || 'http://127.0.0.1:5299') + '/', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1800));
  const info = await p.evaluate(() => {
    const img = document.querySelector('.hero__photo img');
    const r = img.getBoundingClientRect();
    const h1 = document.querySelector('h1');
    const cta = document.querySelector('.hero__ctas .btn').getBoundingClientRect(); const facts = document.querySelector('.facts').getBoundingClientRect();
    return {
      file: img.currentSrc.split('/').pop(), natural: `${img.naturalWidth}x${img.naturalHeight}`, loaded: img.complete && img.naturalWidth > 0,
      box: `${Math.round(r.width)}x${Math.round(r.height)}`, ratio: (r.width / r.height).toFixed(2),
      h1lines: Math.round(h1.getBoundingClientRect().height / parseFloat(getComputedStyle(h1).lineHeight)),
      ctaBottom: Math.round(cta.bottom), heroH: Math.round(document.querySelector('.hero').getBoundingClientRect().height), factsBottom: Math.round(facts.bottom),
      overflow: document.documentElement.scrollWidth > innerWidth,
    };
  });
  console.log(`${w}x${h}`, JSON.stringify(info));
  await p.screenshot({ path: `shots/hc-${w}.png` });
  if (w < 1024) await p.screenshot({ path: `shots/hc-${w}-full.png`, clip: { x: 0, y: 0, width: w, height: info.heroH + 16 }, captureBeyondViewport: true });
  await p.close();
}
console.log('errors:', errs.length ? errs : 'none');
await b.close();
