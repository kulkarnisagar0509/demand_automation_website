// Viewport screenshots of individual sections (sticky and animated content render as a visitor sees them).
// Usage: node sections.mjs <base-url> <width> <height> <id,id,...>
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
const [base = 'http://127.0.0.1:5299', w = '1440', h = '900', ids = 'problems'] = process.argv.slice(2);
const OUT = fileURLToPath(new URL('./shots/', import.meta.url));
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
const p = await b.newPage();
await p.setViewport({ width: +w, height: +h, isMobile: +w < 768, hasTouch: +w < 768 });
await p.goto(base + '/', { waitUntil: 'networkidle0' });
for (const id of ids.split(',')) {
  await p.evaluate((id) => document.getElementById(id).scrollIntoView({ behavior: 'instant' }), id);
  await new Promise((r) => setTimeout(r, 1500));
  await p.screenshot({ path: `${OUT}sec-${id}-${w}.png` });
}
await b.close();
