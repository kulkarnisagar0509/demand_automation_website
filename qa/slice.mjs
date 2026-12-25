import { createRequire } from 'node:module'; const sharp = createRequire(new URL('../package.json', import.meta.url))('sharp');
const [file, chunk = 1800, scale = 0.6] = process.argv.slice(2);
const meta = await sharp(file).metadata();
let i = 0;
for (let top = 0; top < meta.height; top += +chunk, i++) {
  const h = Math.min(+chunk, meta.height - top);
  await sharp(file).extract({ left: 0, top, width: meta.width, height: h }).resize({ width: Math.round(meta.width * scale) }).jpeg({ quality: 80 }).toFile(file.replace('.png', `-part${i}.jpg`));
}
console.log(i, 'parts', meta.width, meta.height);
