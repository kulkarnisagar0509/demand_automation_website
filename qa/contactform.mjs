// Contact page quote form: extra fields, attachments and the email/WhatsApp hand-off.
// Usage: node qa/contactform.mjs <base-url> <fixtures-dir>
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
const [BASE = 'http://127.0.0.1:5299', FIX] = process.argv.slice(2);
const SHOTS = fileURLToPath(new URL('./shots/', import.meta.url));
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
const p = await b.newPage();
const errs = [];
p.on('pageerror', (e) => errs.push(e.message));
p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
const results = [];
const check = (name, ok, detail = '') => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  -> ' + detail : ''}`);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

await p.setViewport({ width: 1440, height: 1000 });
await p.goto(`${BASE}/contact/?service=${encodeURIComponent('Conveyor Systems')}#quote`, { waitUntil: 'networkidle0' });

const fields = await p.evaluate(() => ({
  city: !!document.querySelector('[name="city"]'),
  radios: document.querySelectorAll('[name="equipment"]').length,
  file: !!document.querySelector('[name="files"]'),
  submit: document.querySelector('.quote-form__submit').textContent.trim(),
  service: document.querySelector('[name="service"]').value,
}));
check('contact form has city, new/existing, attachments and "Send Requirement"', fields.city && fields.radios === 2 && fields.file && fields.submit === 'Send Requirement', JSON.stringify(fields));
check('service preselected from URL', fields.service === 'Conveyor Systems', fields.service);

await p.click('.quote-form__submit');
await wait(300);
const empty = await p.evaluate(() => ({ errors: [...document.querySelectorAll('.field__error')].map((e) => e.textContent), focus: document.activeElement?.name }));
check('empty submit: 7 errors including city (service already chosen), focus on name', empty.errors.length === 7 && empty.errors.some((e) => e.includes('city')) && empty.focus === 'name', JSON.stringify(empty));

const input = await p.$('[name="files"]');
await input.uploadFile(path.join(FIX, 'notes.txt'));
await wait(200);
const bad = await p.evaluate(() => document.querySelector('[id$="files-error"]')?.textContent);
check('wrong file type is rejected with a message', bad?.includes('PDF, JPG, PNG or DWG'), bad);
await p.click('.files__remove');
await wait(100);
await (await p.$('[name="files"]')).uploadFile(path.join(FIX, 'panel-layout.pdf'));
await wait(200);
const listed = await p.evaluate(() => ({ items: [...document.querySelectorAll('.files__list li .files__name')].map((e) => e.textContent), err: document.querySelector('[id$="files-error"]')?.textContent || '' }));
check('valid PDF listed, no file error', listed.items.join() === 'panel-layout.pdf' && !listed.err, JSON.stringify(listed));

const type = async (n, v) => { await p.click(`[name="${n}"]`); await p.type(`[name="${n}"]`, v); };
await type('name', 'Test Engineer');
await type('company', 'Test Plant');
await type('phone', '9876543210');
await type('email', 'test@example.com');
await type('city', 'Sinnar MIDC');
await p.click('.choice__option:nth-child(2)');
await type('message', 'Roller conveyor, 12 m, interlocked with existing press.');
await p.click('[name="consent"]');
await p.screenshot({ path: SHOTS + 'contact-form-filled.png', clip: await p.$eval('.quote-form', (el) => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, width: r.width, height: r.height }; }), captureBeyondViewport: true });
await wait(2600);
await p.click('.quote-form__submit');
await wait(500);
const handoff = await p.evaluate(() => ({
  title: document.querySelector('.quote-result__title')?.textContent,
  filesNote: document.querySelector('.quote-result__files')?.textContent,
  mail: decodeURIComponent(document.querySelector('.quote-result a[href^="mailto:"]')?.getAttribute('href') || ''),
}));
check('hand-off reminds to attach the file', handoff.title === 'Your requirement is ready to send' && handoff.filesNote?.includes('panel-layout.pdf'), handoff.filesNote);
check('email summary includes city, new/existing and attachment name', ['City / site location: Sinnar MIDC', 'New or existing: Existing equipment', 'Attachments: panel-layout.pdf'].every((t) => handoff.mail.includes(t)), handoff.mail.slice(0, 400));

// Phone layout.
await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await p.goto(`${BASE}/contact/`, { waitUntil: 'networkidle0' });
const overflow = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
check('no horizontal overflow on phones', !overflow);
await p.screenshot({ path: SHOTS + 'contact-form-390.png', clip: await p.$eval('.quote-form', (el) => { const r = el.getBoundingClientRect(); return { x: 0, y: r.y + scrollY, width: 390, height: r.height }; }), captureBeyondViewport: true });

console.log(results.join('\n'));
console.log('console/page errors:', errs.length ? errs : 'none');
await b.close();
