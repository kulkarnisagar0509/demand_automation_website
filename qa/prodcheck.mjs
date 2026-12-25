// Production build check: unconfirmed content must not appear. Usage: node qa/prodcheck.mjs <base>
import puppeteer from 'puppeteer-core';
const BASE = process.argv[2] || 'http://127.0.0.1:5310';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
const checks = [
  ['/about-us/', ['Brands We Work With', 'Londhe', 'Established', 'Cash, cheque']],
  ['/industries/', ['Automotive and auto components', 'Pharmaceutical and packaging']],
  ['/contact/', ['93706', 'wa.me', 'salesdemandautomation']],
  ['/solutions/plc-control-panels/', ['MicroLogix', 'HVAC', 'Power-on and I/O checks']],
  ['/solutions/conveyor-systems/', ['Bucket conveyors', 'Conveyor Types']],
  ['/faqs/', ['Allen-Bradley', 'net banking']],
];
const errs = [];
for (const [path, banned] of checks) {
  const p = await b.newPage();
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(BASE + path, { waitUntil: 'networkidle0' });
  const html = await p.evaluate(() => document.body.innerHTML);
  const found = banned.filter((t) => html.includes(t));
  console.log(`${found.length ? 'FAIL' : 'PASS'}  ${path} hides unconfirmed items${found.length ? '  -> found: ' + found.join(', ') : ''}`);
  await p.close();
}
console.log('page errors:', errs.length ? errs : 'none');
await b.close();
