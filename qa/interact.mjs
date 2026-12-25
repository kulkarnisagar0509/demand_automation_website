import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { SITE_PAGES } from '../pages.config.mjs';
const BASE = process.argv[2] || 'http://127.0.0.1:5299';
const SHOTS = fileURLToPath(new URL('./shots/', import.meta.url));
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
const results = [];
const check = (name, ok, detail = '') => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  -> ' + detail : ''}`);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];
function watch(page) {
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
}

// ---------- Mobile ----------
{
  const page = await browser.newPage();
  watch(page);
  await page.setViewport({ width: 360, height: 400, isMobile: true, hasTouch: true });
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
  await wait(800);
  const floats = await page.evaluate(() => {
    const wa = document.querySelector('.float-btn--wa')?.getBoundingClientRect();
    const top = document.querySelector('.float-btn--top');
    return { bar: !!document.querySelector('.action-bar'), waRight: wa ? Math.round(innerWidth - wa.right) : null, topHidden: getComputedStyle(top).display === 'none' };
  });
  check('phones: no action bar, only WhatsApp bottom-right', !floats.bar && floats.waRight !== null && floats.waRight < 30 && floats.topHidden, JSON.stringify(floats));

  await page.click('.nav-toggle');
  await wait(400);
  const menu = await page.evaluate(() => ({
    expanded: document.querySelector('.nav-toggle').getAttribute('aria-expanded'),
    hidden: !document.getElementById('mobile-menu').classList.contains('is-open'),
    focus: document.activeElement?.textContent?.trim(),
    overflow: document.documentElement.style.overflow,
  }));
  check('mobile menu opens', menu.expanded === 'true' && !menu.hidden, JSON.stringify(menu));
  await page.screenshot({ path: SHOTS + 'menu-390.png' });
  // Tab many times: focus must stay inside the menu or on its toggle.
  let escaped = false;
  for (let i = 0; i < 25; i++) {
    await page.keyboard.press('Tab');
    const inside = await page.evaluate(() => document.getElementById('mobile-menu').contains(document.activeElement) || document.activeElement === document.querySelector('.nav-toggle'));
    if (!inside) escaped = true;
  }
  check('focus trapped inside mobile menu', !escaped);
  // Expand Solutions sub-list.
  await page.evaluate(() => document.querySelector('.mobile-menu__link--button').click());
  await wait(200);
  await wait(400);
  const subOpen = await page.$eval('#mobile-solutions', (el) => getComputedStyle(el).visibility === 'visible' && el.querySelectorAll('a').length);
  check('mobile Solutions group expands with All solutions + 9 links', subOpen === 10, String(subOpen));
  await page.screenshot({ path: SHOTS + 'menu-390-solutions.png' });
  await page.keyboard.press('Escape');
  await wait(300);
  const closed = await page.evaluate(() => ({
    hidden: !document.getElementById('mobile-menu').classList.contains('is-open'),
    focusToggle: document.activeElement === document.querySelector('.nav-toggle'),
    overflow: document.documentElement.style.overflow,
  }));
  check('Escape closes menu and returns focus to toggle', closed.hidden && closed.focusToggle && closed.overflow === '', JSON.stringify(closed));

  // Tapping a menu link opens that page, with the matching nav item marked current.
  await page.click('.nav-toggle');
  await wait(300);
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle0' }),
    page.evaluate(() => [...document.querySelectorAll('.mobile-menu__link')].find((a) => a.textContent.trim() === 'FAQs').click()),
  ]);
  const afterLink = await page.evaluate(() => ({ path: location.pathname, h1: document.querySelector('h1')?.textContent, current: document.querySelector('.nav-desktop [aria-current="page"]')?.textContent }));
  check('menu link opens the FAQs page, marked current in the nav', afterLink.path === '/faqs/' && afterLink.h1 === 'Frequently Asked Questions' && afterLink.current === 'FAQs', JSON.stringify(afterLink));
  await page.close();
}

// ---------- Desktop ----------
{
  const page = await browser.newPage();
  watch(page);
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });

  // Solutions dropdown via keyboard.
  await page.focus('.solutions > button');
  await page.keyboard.press('Enter');
  await wait(400);
  const dd = await page.evaluate(() => ({
    expanded: document.querySelector('.solutions > button').getAttribute('aria-expanded'),
    links: document.querySelector('.solutions__panel.is-open') ? document.querySelectorAll('.solutions__panel a').length : 0,
  }));
  check('Solutions dropdown opens with keyboard (9 solutions, All solutions, prompt)', dd.expanded === 'true' && dd.links === 11, JSON.stringify(dd));
  await page.screenshot({ path: SHOTS + 'dropdown-1440.png' });
  await page.keyboard.press('Escape');
  await wait(200);
  const ddClosed = await page.evaluate(() => document.querySelector('.solutions > button').getAttribute('aria-expanded') === 'false' && document.activeElement === document.querySelector('.solutions > button'));
  check('Escape closes dropdown and keeps focus on trigger', ddClosed);

  // Every in-page link resolves to an element; every same-site link resolves to a page.
  const links = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')));
  const missingAnchors = await page.evaluate((hrefs) => hrefs.filter((h) => h.startsWith('/#') || h.startsWith('#')).map((h) => h.replace(/^\/?#/, '')).filter((id) => id && !document.getElementById(id)), links);
  check('all in-page anchors exist', missingAnchors.length === 0, missingAnchors.join(', '));
  const internal = [...new Set(links.filter((h) => h.startsWith('/') && !h.startsWith('/#')))];
  for (const href of internal) {
    const res = await fetch(BASE + href);
    const text = await res.text();
    check(`internal link ${href}`, res.ok && text.includes('<div id="root"'), String(res.status));
  }
  const tel = links.filter((h) => h.startsWith('tel:'));
  const wa = links.filter((h) => h.includes('wa.me'));
  const mail = links.filter((h) => h.startsWith('mailto:'));
  check('tel links use +918308533385', tel.length > 0 && tel.every((h) => h === 'tel:+918308533385'), `${tel.length} links`);
  check('WhatsApp / mailto links present in review mode', wa.length > 0 && mail.length > 0, `wa ${wa.length}, mail ${mail.length}`);
  const logoLink = await page.$eval('.site-header__brand', (a) => a.getAttribute('href'));
  check('header logo links home', logoLink === '/');

  // Service rows now open their solution pages.
  const svcHref = await page.$eval('#service-vfd .svc__link', (a) => a.getAttribute('href'));
  check('home service row links to its solution page', svcHref === '/solutions/vfd-control-panels/', svcHref);

  // FAQ keyboard.
  await page.evaluate(() => document.getElementById('faq').scrollIntoView());
  await page.focus('.faq__trigger');
  await page.keyboard.press('ArrowDown');
  const focusedSecond = await page.evaluate(() => document.activeElement === document.querySelectorAll('.faq__trigger')[1]);
  await page.keyboard.press('Enter');
  await wait(400);
  const faqState = await page.evaluate(() => [...document.querySelectorAll('.faq__trigger')].map((b) => b.getAttribute('aria-expanded')));
  const panelVisible = await page.evaluate(() => getComputedStyle(document.querySelectorAll('.faq__panel')[1]).visibility);
  check('FAQ arrow key moves focus, Enter opens one panel', focusedSecond && faqState.join() === 'false,true,false' && panelVisible === 'visible', faqState.join());
  const closedHidden = await page.evaluate(() => getComputedStyle(document.querySelectorAll('.faq__panel')[0]).visibility);
  check('closed FAQ answers hidden from assistive tech', closedHidden === 'hidden');

  // Quote form.
  await page.evaluate(() => document.getElementById('quote').scrollIntoView());
  await page.click('.quote-form__submit');
  await wait(300);
  const v = await page.evaluate(() => ({
    errors: document.querySelectorAll('.field__error').length,
    invalid: document.querySelectorAll('[aria-invalid="true"]').length,
    focus: document.activeElement?.name,
    notice: document.querySelector('.quote-form__notice')?.textContent,
  }));
  check('empty submit shows 7 inline errors and focuses first field', v.errors === 7 && v.invalid === 7 && v.focus === 'name', JSON.stringify(v));
  await page.screenshot({ path: SHOTS + 'form-errors.png', clip: await page.$eval('.quote-form', (el) => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y + window.scrollY, width: r.width, height: r.height }; }) , captureBeyondViewport: true });

  await page.type('[name="phone"]', '12345');
  await page.type('[name="email"]', 'not-an-email');
  await page.click('.quote-form__submit');
  await wait(200);
  const msgs = await page.evaluate(() => [...document.querySelectorAll('.field__error')].map((e) => e.textContent));
  check('bad phone / email give specific messages', msgs.some((m) => m.includes('10-digit')) && msgs.some((m) => m.includes('name@company.com')), msgs.join(' | '));

  // Valid entry.
  const fill = async (sel, val) => {
    await page.click(sel);
    await page.$eval(sel, (el) => el.select());
    await page.keyboard.press('Backspace');
    await page.type(sel, val);
  };
  await fill('[name="name"]', 'Test Engineer');
  await fill('[name="company"]', 'Test Plant');
  await fill('[name="phone"]', '+91 98765 43210');
  await fill('[name="email"]', 'test@example.com');
  await page.select('[name="service"]', 'VFD Control Panels');
  await fill('[name="message"]', 'Two 15 kW pump VFD panels with bypass, Delta drives.');
  await page.click('[name="consent"]');
  await wait(2600);
  await page.click('.quote-form__submit');
  await wait(500);
  const handoff = await page.evaluate(() => ({
    title: document.querySelector('.quote-result__title')?.textContent,
    mail: document.querySelector('.quote-result a[href^="mailto:"]')?.getAttribute('href')?.slice(0, 80),
    wa: !!document.querySelector('.quote-result a[href*="wa.me"]'),
    focused: document.activeElement?.classList.contains('quote-result__title'),
  }));
  check('valid submit without form endpoint hands off honestly (no fake success)', handoff.title === 'Your requirement is ready to send' && handoff.wa && handoff.focused, JSON.stringify(handoff));
  await page.screenshot({ path: SHOTS + 'form-handoff.png', clip: await page.$eval('.quote-form', (el) => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y + window.scrollY, width: r.width, height: r.height }; }), captureBeyondViewport: true });
  console.log('DEBUG', JSON.stringify(await page.evaluate(() => ({ notice: document.querySelector('.quote-form__notice')?.textContent, errs: [...document.querySelectorAll('.field__error')].map(e=>e.textContent), vals: [...document.querySelectorAll('.quote-form [name]')].map(e=>e.name+'='+(e.type==='checkbox'?e.checked:e.value)) }))));
  await page.evaluate(() => document.querySelector('.quote-result__minor button:last-child')?.click());
  await wait(200);
  const kept = await page.$eval('[name="name"]', (el) => el.value);
  check('Edit details returns to form with values kept', kept === 'Test Engineer');
  await page.close();
}

// ---------- Too-fast submission (bot timing check) ----------
{
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.quote-form');
  await page.evaluate(() => {
    const set = (n, v) => {
      const el = document.querySelector(`[name="${n}"]`);
      const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : el.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v);
      el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
    };
    set('name', 'Bot'); set('company', 'Bot Co'); set('phone', '9876543210'); set('email', 'b@b.com'); set('service', 'Other'); set('message', 'buy cheap things now please');
    document.querySelector('[name="consent"]').click();
    document.querySelector('.quote-form__submit').click();
  });
  await wait(300);
  const msg = await page.evaluate(() => document.querySelector('.quote-form__notice')?.textContent || document.querySelector('.quote-result__title')?.textContent);
  check('instant (bot-speed) submission is rejected', msg?.includes('very quick'), msg);
  await page.close();
}

// ---------- Other pages ----------
for (const [path, title] of [['/privacy-policy/', 'Privacy Policy | Demand Automation'], ['/terms-of-use/', 'Terms of Use | Demand Automation'], ['/404.html', 'Page Not Found | Demand Automation']]) {
  const page = await browser.newPage();
  watch(page);
  await page.setViewport({ width: 390, height: 800 });
  await page.goto(BASE + path, { waitUntil: 'networkidle0' });
  const info = await page.evaluate(() => ({ title: document.title, h1: document.querySelector('h1')?.textContent, desc: document.querySelector('meta[name=description]')?.content?.length, overflow: document.documentElement.scrollWidth > innerWidth }));
  check(`page ${path}`, info.title === title && info.h1 && info.desc > 50 && !info.overflow, JSON.stringify(info));
  await page.screenshot({ path: SHOTS + `page-${path.replace(/\W+/g, '_')}.png`, fullPage: true });
  await page.close();
}

// ---------- Inner pages ----------
for (const p of SITE_PAGES) {
  const page = await browser.newPage();
  watch(page);
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(`${BASE}/${p.path}`, { waitUntil: 'networkidle0' });
  const info = await page.evaluate(() => ({
    title: document.title,
    h1s: document.querySelectorAll('h1').length,
    crumbs: document.querySelectorAll('.crumbs li').length,
    robots: document.querySelector('meta[name=robots]')?.content || '',
    canonical: !!document.querySelector('link[rel=canonical]'),
    ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent)['@type']),
    overflow: document.documentElement.scrollWidth > innerWidth,
  }));
  const ok =
    info.title === p.title &&
    info.h1s === 1 &&
    !info.overflow &&
    (p.noindex ? info.robots === 'noindex' && !info.canonical : info.canonical && info.crumbs >= 2 && info.ld.includes('BreadcrumbList'));
  check(`inner page /${p.path}`, ok, JSON.stringify({ h1s: info.h1s, crumbs: info.crumbs, ld: info.ld }));
  await page.close();
}

// Solution page quote button opens the Contact form with that service selected.
{
  const page = await browser.newPage();
  watch(page);
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(`${BASE}/solutions/vfd-control-panels/`, { waitUntil: 'networkidle0' });
  const current = await page.$eval('.nav-desktop [aria-current="page"], .nav-desktop .nav-link.is-active', (el) => el.textContent.trim());
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle0' }), page.click('.page-hero .btn--primary')]);
  await wait(800);
  const pre = await page.evaluate(() => ({ path: location.pathname, hash: location.hash, service: document.querySelector('[name="service"]').value }));
  check('solution page: Solutions marked active; quote button preselects the service on Contact', current.startsWith('Solutions') && pre.path === '/contact/' && pre.hash === '#quote' && pre.service === 'VFD Control Panels', JSON.stringify({ current, ...pre }));
  await page.close();
}

// ---------- Problem explorer ----------
{
  const page = await browser.newPage();
  watch(page);
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
  const tabs = await page.$$eval('#problems [role="tab"]', (els) => els.map((e) => e.getAttribute('aria-selected')));
  check('explorer: 5 tabs, first selected by default', tabs.length === 5 && tabs[0] === 'true' && tabs.filter((t) => t === 'true').length === 1, tabs.join(','));
  await page.focus('#problems [role="tab"]');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  const kb = await page.evaluate(() => ({
    focus: document.activeElement.textContent,
    selected: document.activeElement.getAttribute('aria-selected'),
    title: document.querySelector('#problems .explorer__title').textContent,
    labelled: document.querySelector('#problems [role="tabpanel"]').getAttribute('aria-labelledby') === document.activeElement.id,
  }));
  check('explorer: arrow keys move focus and update the panel', kb.selected === 'true' && kb.title.startsWith('Mistakes') && kb.labelled, JSON.stringify(kb));
  await page.click('#problems [role="tab"]:last-child');
  const clicked = await page.$eval('#problems .explorer__title', (e) => e.textContent);
  check('explorer: click selects a problem', clicked.startsWith('You cannot see'), clicked);
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await wait(300);
  const acc = await page.evaluate(() => {
    const btns = [...document.querySelectorAll('#problems .explorer-acc__trigger')];
    const hidden = [...document.querySelectorAll('#problems .explorer-acc__panel')].map((p) => getComputedStyle(p).visibility);
    return { count: btns.length, open: btns.map((b) => b.getAttribute('aria-expanded')).join(','), hidden: hidden.join(',') };
  });
  check('explorer on phones: accordion, all closed, closed panels hidden', acc.count === 5 && acc.open === 'false,false,false,false,false' && acc.hidden === 'hidden,hidden,hidden,hidden,hidden', JSON.stringify(acc));
  await page.tap('#problems .explorer-acc__item:nth-child(4) .explorer-acc__trigger');
  await wait(400);
  const tapped = await page.$$eval('#problems .explorer-acc__trigger', (els) => els.map((e) => e.getAttribute('aria-expanded')).join(','));
  check('explorer on phones: tap opens another problem', tapped === 'false,false,false,true,false', tapped);
  await page.close();
}

// ---------- Reduced motion ----------
{
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.getElementById('problems').scrollIntoView({ behavior: 'instant' }));
  const op = await page.evaluate(() => getComputedStyle(document.querySelector('#problems .reveal')).opacity);
  const anim = await page.evaluate(() => getComputedStyle(document.querySelector('.hero__title')).animationName);
  check('reduced motion: content visible without waiting, no hero animation', op === '1' && anim === 'none', `opacity ${op}, animation ${anim}`);
  await page.close();
}

console.log(results.join('\n'));
console.log('console/page errors:', errors.length ? errors : 'none');
await browser.close();
