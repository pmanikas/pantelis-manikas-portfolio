// Runs before the build. Makes small WebP copies of the project images from the admin, with a
// still frame for each animated one, and lists them in project-images.generated.ts.
// An image that can't be converted keeps its original address, so it never stops a deploy.
import { createHash } from 'node:crypto';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { API_ROOT } from './config.mjs';

const MAX_WIDTH = 800; // twice the size of a project card, for sharp screens
const OUT_DIR = 'src/assets/projects';
const MAP_FILE = 'src/app/shared/data/project-images.generated.ts';
const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

async function convert(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const original = Buffer.from(await response.arrayBuffer());

  const name = decodeURIComponent(new URL(url).pathname).split('/').pop()
    .replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  // The hash gives a changed image a new address, so browsers can cache these for long
  const hash = createHash('sha256').update(original).digest('hex').slice(0, 8);
  const resize = { width: MAX_WIDTH, withoutEnlargement: true };
  const isAnimated = ((await sharp(original).metadata()).pages || 1) > 1;

  const save = async (suffix, image) => {
    const file = `${name}-${hash}${suffix}.webp`;
    const data = await image.toBuffer();
    await writeFile(`${OUT_DIR}/${file}`, data);
    return { path: `/assets/projects/${file}`, size: data.length };
  };

  const still = await save('', sharp(original).resize(resize).webp({ quality: 80 }));
  const animated = isAnimated
    && await save('-animated', sharp(original, { animated: true }).resize(resize).webp({ quality: 60, effort: 6 }));

  const smaller = [still, ...(animated ? [animated] : [])].map(({ size }) => kb(size)).join(' + ');
  console.log(`${name}: ${kb(original.length)} -> ${smaller}`);
  return { still: still.path, ...(animated && { animated: animated.path }) };
}

await rm(OUT_DIR, { recursive: true, force: true });
await mkdir(OUT_DIR, { recursive: true });

const images = {};
try {
  const response = await fetch(`${API_ROOT}projects/`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const urls = [...new Set((await response.json()).map(({ image }) => image).filter(Boolean))];

  await Promise.all(urls.map(async (url) => {
    try {
      images[url] = await convert(url);
    } catch (error) {
      console.warn(`Kept the original of ${url}: ${error.message}`);
    }
  }));
} catch (error) {
  console.warn(`Kept all original project images: ${error.message}`);
}

await writeFile(MAP_FILE, `// Written by scripts/optimize-images.mjs before each build
const PROJECT_IMAGES: Record<string, { still: string; animated?: string }> = ${JSON.stringify(images, null, 2)};

export default PROJECT_IMAGES;
`);
