import { readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const directory = path.resolve('public/images');
const images = (await readdir(directory)).filter((file) => file.endsWith('.jpg'));

for (const image of images) {
  const input = path.join(directory, image);
  const stem = path.basename(image, '.jpg');
  const { width } = await sharp(input).metadata();
  if (!width) continue;

  for (const target of [...new Set([480, 960, width])]) {
    if (target > width) continue;
    await sharp(input)
      .resize({ width: target })
      .webp({ quality: 78, effort: 5 })
      .toFile(path.join(directory, `${stem}-${target}.webp`));
  }
}
