// Compresses the source photos in assets-src/photos into responsive WebP files in public/images.
// To replace a temporary photo with a real Demand Automation photo: drop the new JPG/PNG into
// assets-src/photos with the same file name, run `npm run images`, then set `stock: false`
// for that photo in src/content/images.js.
import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'assets-src/photos';
const OUT = 'public/images';
const WIDTHS = [480, 800, 1200, 1600];

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));

for (const file of files) {
  const name = path.parse(file).name;
  const input = sharp(path.join(SRC, file)).rotate();
  const { width } = await input.metadata();
  for (const w of WIDTHS) {
    if (w > width) continue;
    await input
      .clone()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 70, effort: 6 })
      .toFile(path.join(OUT, `${name}-${w}.webp`));
  }
  console.log('optimized', name);
}
