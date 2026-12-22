// =====================================================================
// IMAGE OPTIMIZATION
// Takes the original images from assets-src/<folder>/ and creates in public/images/<folder>/
// two WebP versions of each one: 640px and 1280px wide.
// By default sharp does NOT copy metadata: no EXIF, no GPS position in the published photos.
// Usage: npm run images
// =====================================================================
import { readdir, mkdir } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const SRC = 'assets-src';
const OUT = 'public/images';
const WIDTHS = [640, 1280];
const EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff']);

// Folders of assets-src that are not images of the site (e.g. the 3D model and its textures)
const SKIP = new Set(['owl', 'logo', 'unused']);

for (const folder of await readdir(SRC, { withFileTypes: true })) {
  if (!folder.isDirectory() || SKIP.has(folder.name)) continue;
  const outDir = join(OUT, folder.name);
  await mkdir(outDir, { recursive: true });

  for (const file of await readdir(join(SRC, folder.name))) {
    const { name, ext } = parse(file);
    if (!EXTENSIONS.has(ext.toLowerCase())) continue;

    for (const width of WIDTHS) {
      const target = join(outDir, `${name}-${width}.webp`);
      await sharp(join(SRC, folder.name, file))
        .rotate() // straightens photos based on the orientation saved by the camera
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(target);
      console.log('✓', target);
    }
  }
}
