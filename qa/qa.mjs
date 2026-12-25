import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';

const BASE = process.argv[2] || 'http://127.0.0.1:5299';
const PATH = process.argv[3] || '/';
const OUT = fileURLToPath(new URL('./shots/', import.meta.url));
const widths = (process.argv[4] || '360,390,768,1024,1440,1920').split(',').map(Number);
mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-first-run', '--hide-scrollbars'],
});

for (const w of widths) {
  const page = await browser.newPage();
  const logs = [];
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(`${m.type()}: ${m.text()}`));
  page.on('pageerror', (e) => logs.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => logs.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`));
  page.on('response', (r) => r.status() >= 400 && logs.push(`http ${r.status()}: ${r.url()}`));
  await page.setViewport({ width: w, height: w < 768 ? 800 : 900, deviceScaleFactor: 1 });
  await page.goto(BASE + PATH, { waitUntil: 'networkidle0' });
  // Scroll through to trigger reveals and lazy images.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 140));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 1200));
  const report = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const offenders = [];
    document.querySelectorAll('body *').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width && (r.right > vw + 1 || r.left < -1)) {
        const cs = getComputedStyle(el);
        if (cs.position === 'fixed' || el.closest('[hidden]')) return;
        offenders.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} [${Math.round(r.left)}..${Math.round(r.right)}]`);
      }
    });
    const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.loading !== 'lazy').map((i) => i.src);
    return {
      scrollW: document.documentElement.scrollWidth,
      vw,
      height: document.body.scrollHeight,
      offenders: offenders.slice(0, 12),
      broken,
      h1: [...document.querySelectorAll('h1')].map((h) => h.textContent.trim()),
    };
  });
  await page.screenshot({ path: `${OUT}home-${w}.png`, fullPage: true });
  console.log(JSON.stringify({ w, ...report, logs }, null, 1));
  await page.close();
}
await browser.close();
