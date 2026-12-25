// Full-page screenshot of one URL at one width, plus console errors.
// Usage: node qa/pageshot.mjs <url> <width> <name>
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
const [url, w = '1440', name = 'page'] = process.argv.slice(2);
const OUT = fileURLToPath(new URL('./shots/', import.meta.url));
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
const p = await b.newPage();
const errs = [];
p.on('pageerror', (e) => errs.push(e.message));
p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
p.on('response', (r) => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
await p.setViewport({ width: +w, height: 900, isMobile: +w < 768, hasTouch: +w < 768 });
await p.goto(url, { waitUntil: 'networkidle0' });
// Scroll through so reveal animations and lazy images settle.
const h = await p.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < h; y += 600) {
  await p.evaluate((y) => window.scrollTo(0, y), y);
  await new Promise((r) => setTimeout(r, 120));
}
await p.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 900));
const info = await p.evaluate(() => ({
  title: document.title,
  h1: [...document.querySelectorAll('h1')].map((e) => e.textContent),
  overflow: document.documentElement.scrollWidth > innerWidth,
  height: document.documentElement.scrollHeight,
}));
await p.screenshot({ path: `${OUT}${name}-${w}.png`, fullPage: true });
console.log(JSON.stringify(info), 'errors:', errs.length ? errs : 'none');
await b.close();
