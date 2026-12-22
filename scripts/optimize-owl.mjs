// =====================================================================
// 3D OWL OPTIMIZATION for the web.
// Starts from the uncompressed model and writes public/models/owl.glb:
// - geometry compressed with meshopt (~20 KB decoder, bundled with the site; Draco weighs ~300)
// - texture converted to WebP
// - unused data removed. No mesh simplification: the shape stays identical.
// Usage: npm run owl
// =====================================================================
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, meshopt, prune, textureCompress, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import sharp from 'sharp';
import { mkdirSync, statSync } from 'node:fs';

const SRC = 'assets-src/owl/gufo4_site.glb';
const OUT = 'public/models/owl.glb';

await MeshoptDecoder.ready;
await MeshoptEncoder.ready;
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });

const doc = await io.read(SRC);
await doc.transform(
  dedup(),
  prune(),
  weld(),
  textureCompress({ encoder: sharp, targetFormat: 'webp', quality: 82, resize: [1024, 1024] }),
  meshopt({ encoder: MeshoptEncoder, level: 'high' }),
);
mkdirSync('public/models', { recursive: true });
await io.write(OUT, doc);
console.log(`${OUT}: ${Math.round(statSync(OUT).size / 1024)} KB (from ${Math.round(statSync(SRC).size / 1024)} KB)`);
