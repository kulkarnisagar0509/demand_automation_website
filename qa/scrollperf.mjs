// Scrolls the whole page frame by frame under a Chrome trace and totals the rendering work
// (style, layout, paint, raster, compositing). Headless Chrome caps frame rate, so this compares
// the work done per scroll rather than fps. Usage: node scrollperf.mjs <base-url> [width] [height]
import puppeteer from 'puppeteer-core';
const [base = 'http://127.0.0.1:5299', w = '1440', h = '900'] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
const p = await b.newPage();
await p.setViewport({ width: +w, height: +h, isMobile: +w < 768, hasTouch: +w < 768 });
await p.goto(base + '/', { waitUntil: 'networkidle0' });
const pass = () => p.evaluate(() => new Promise((resolve) => {
  document.documentElement.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  const max = document.documentElement.scrollHeight - innerHeight;
  const tick = () => { if (scrollY >= max - 1) return resolve(); window.scrollBy(0, 24); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}));
await pass(); // warm-up: loads lazy images
await p.tracing.start({ categories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'cc', 'gpu'] });
await pass();
const trace = JSON.parse(Buffer.from(await p.tracing.stop()).toString("utf8"));
const watch = { Paint: 0, RasterTask: 0, UpdateLayerTree: 0, Layout: 0, UpdateLayoutTree: 0, 'LayerTreeHostImpl::PrepareToDraw': 0, 'Graphics.Pipeline': 0 };
for (const e of trace.traceEvents) if (e.ph === 'X' && e.name in watch) watch[e.name] += (e.dur || 0) / 1000;
const out = Object.fromEntries(Object.entries(watch).filter(([, v]) => v).map(([k, v]) => [k, Math.round(v)]));
out.total_ms = Object.values(out).reduce((a, c) => a + c, 0);
console.log(JSON.stringify(out));
await b.close();
