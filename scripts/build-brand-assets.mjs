// Generates web-ready brand files from the supplied logo PNGs in assets-src/logos.
// The supplied files sit on an opaque white background. This script only removes that
// background (near-white pixels become transparent); the logo artwork itself keeps its
// original colours and proportions. Run: npm run brand
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';

const SRC = 'assets-src/logos';
const OUT = 'public/brand';
await mkdir(OUT, { recursive: true });

// Pixels with any channel darker than 215 stay fully opaque and untouched.
// Near-white pixels (background + anti-aliased edges) fade to transparent.
async function removeWhite(file) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const min = Math.min(r, g, b);
    let a = 255;
    if (min >= 250) a = 0;
    else if (min >= 215) a = Math.round(((255 - min) / 40) * 255);
    out[j] = r; out[j + 1] = g; out[j + 2] = b; out[j + 3] = a;
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toBuffer()
    .then((buf) => sharp(buf).trim({ threshold: 1 }).png().toBuffer());
}

const lockup = await removeWhite(`${SRC}/lockup-horizontal.png`);
for (const h of [56, 112, 168]) {
  await sharp(lockup).resize({ height: h }).png({ compressionLevel: 9 }).toFile(`${OUT}/da-logo-horizontal-${h}.png`);
  await sharp(lockup).resize({ height: h }).webp({ quality: 92, alphaQuality: 100 }).toFile(`${OUT}/da-logo-horizontal-${h}.webp`);
}
const lockMeta = await sharp(lockup).metadata();
console.log('lockup (trimmed)', lockMeta.width, 'x', lockMeta.height);

const mono = await removeWhite(`${SRC}/monogram.png`);
await sharp(mono).resize({ width: 240 }).png({ compressionLevel: 9 }).toFile(`${OUT}/da-monogram-240.png`);

// Icons keep the monogram on its original white ground so the black "D" stays visible on dark browser tabs.
async function squareIcon(size, pad) {
  const inner = await sharp(mono).resize({ width: size - pad * 2, height: size - pad * 2, fit: 'inside' }).toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: '#FFFFFF' } })
    .composite([{ input: inner, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}
await writeFile('public/apple-touch-icon.png', await squareIcon(180, 16));
await writeFile(`${OUT}/icon-192.png`, await squareIcon(192, 16));
await writeFile(`${OUT}/icon-512.png`, await squareIcon(512, 44));
await writeFile('public/favicon-32.png', await squareIcon(32, 1));

// favicon.ico containing PNG-encoded 16/32/48 images.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => squareIcon(s, s > 16 ? 1 : 0)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(s, e); header.writeUInt8(s, e + 1); header.writeUInt8(0, e + 2); header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[i].length, e + 8); header.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
await writeFile('public/favicon.ico', Buffer.concat([header, ...pngs]));

// Social preview (1200x630): logo on white with a charcoal band carrying the service line.
const ogLogo = await sharp(lockup).resize({ width: 820, height: 290, fit: 'inside' }).toBuffer();
const ogLogoMeta = await sharp(ogLogo).metadata();
const band = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="462" width="1200" height="168" fill="#17191C"/>
  <rect x="0" y="458" width="1200" height="4" fill="#0756B5"/>
  <polygon points="72,552 86,528 100,552" fill="#D99A00"/>
  <text x="122" y="534" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="34" fill="#FFFFFF">PLC &amp; VFD Control Panels, SPM &amp; Automation</text>
  <text x="122" y="578" font-family="Segoe UI, Arial, sans-serif" font-size="26" fill="#C9CFD6">Malegaon MIDC, Sinnar, Nashik</text>
</svg>`);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#FFFFFF' } })
  .composite([
    { input: ogLogo, left: Math.round((1200 - ogLogoMeta.width) / 2), top: Math.round((458 - ogLogoMeta.height) / 2) },
    { input: band, left: 0, top: 0 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile('public/og-image.jpg');

console.log('brand assets written');
