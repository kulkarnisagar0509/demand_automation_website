// Writes the static HTML shell for every internal page listed in pages.config.mjs.
// Run `npm run pages` after adding a page or changing a title/description there.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { SITE_PAGES } from '../pages.config.mjs';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Same confirmed facts as the homepage's LocalBusiness block (name, address, phone, GST).
const LOCAL_BUSINESS = `
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Demand Automation",
        "url": "%VITE_SITE_URL%/",
        "logo": "%VITE_SITE_URL%/brand/icon-512.png",
        "image": "%VITE_SITE_URL%/og-image.jpg",
        "telephone": "+91-8308533385",
        "taxID": "27BATPL1355D1ZM",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Plot No. B-6, Malegaon MIDC",
          "addressLocality": "Sinnar",
          "addressRegion": "Maharashtra",
          "postalCode": "422113",
          "addressCountry": "IN"
        }
      }
    </script>`;

function html({ page, path: urlPath, entry, title, description, noindex, localBusiness }) {
  const url = `%VITE_SITE_URL%/${urlPath}`;
  return `<!doctype html>
<html lang="en-IN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
${noindex ? '    <meta name="robots" content="noindex" />\n' : `    <link rel="canonical" href="${url}" />\n`}    <meta name="theme-color" content="#FFFFFF" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Demand Automation" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="%VITE_SITE_URL%/og-image.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preload" as="image" type="image/webp" href="/brand/da-logo-horizontal-112.webp" />${localBusiness ? LOCAL_BUSINESS : ''}
  </head>
  <body>
    <div id="root" data-page="${page}"></div>
    <noscript>
      <p style="padding:16px;font-family:sans-serif">Demand Automation, Plot No. B-6, Malegaon MIDC, Sinnar, Nashik 422113. Call +91 83085 33385.</p>
    </noscript>
    <script type="module" src="/src/entries/${entry}.jsx"></script>
  </body>
</html>
`;
}

for (const p of SITE_PAGES) {
  const dir = p.path.replace(/\/$/, '');
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html(p));
  console.log('wrote', `${dir}/index.html`);
}
