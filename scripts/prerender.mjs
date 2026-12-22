// =====================================================================
// PAGE PRERENDERING (after "vite build").
// The site is a React app: without JavaScript the HTML would be empty. Readers that do not
// run JavaScript (previews on LinkedIn, WhatsApp, Slack and some search engines)
// would see neither the texts nor the metadata of each page.
// This script opens every page in headless Chrome, saves the rendered HTML
// to dist/<path>.html and writes sitemap.xml and robots.txt.
// In the browser React still starts from scratch: the saved HTML is only for those readers.
// Pages are discovered automatically: it starts from the home and follows the internal links.
// =====================================================================
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { promisify } from 'node:util';
import { loadEnv, preview } from 'vite';

const run = promisify(execFile);
const DIST = 'dist';
const PORT = 4180;
const SITE_URL = (loadEnv('production', process.cwd(), '').VITE_SITE_URL ?? '').replace(/\/$/, '');
const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const NOT_FOUND = '/__page-that-does-not-exist__';

// Without Chrome the site still works (just without prerendered pages): warn and exit
if (!existsSync(CHROME)) {
  console.warn(`[prerender] Chrome not found (${CHROME}): set CHROME_PATH. Pages were not prerendered and security headers were not written.`);
  process.exit(0);
}

// ---- Local server on the dist folder -------------------------------------
const server = await preview({ preview: { port: PORT, strictPort: true }, logLevel: 'silent' });
const profileDir = mkdtempSync(join(tmpdir(), 'prerender-'));

// HTML of a page after React has rendered it (virtual time: waits for loading to finish)
async function dump(path) {
  const { stdout } = await run(
    CHROME,
    ['--headless=new', '--disable-gpu', '--user-agent=Mozilla/5.0 (Prerender) Chrome', `--user-data-dir=${profileDir}`, '--virtual-time-budget=6000', '--dump-dom', `http://localhost:${PORT}${path}`],
    { maxBuffer: 20 * 1024 * 1024 },
  );
  return (
    '<!DOCTYPE html>\n' +
    stdout
      // theme and scrolling are decided by the visitor's browser (script in the <head>)
      .replace(/<html([^>]*?) data-theme="[^"]*"/, '<html$1')
      .replace(/<html([^>]*?) data-smooth-scroll="[^"]*"/, '<html$1')
      // code of the live demos: downloaded only when needed, not together with the page
      .replace(/<link rel="modulepreload"[^>]*\/(?:BeeHive|OwlDemo)-[^>]*>/g, '')
      // the generic title of index.html stays only if the page has no title of its own
      .replace(/(<title data-seo[\s\S]*?)<title>[^<]*<\/title>/, '$1')
  );
}

// ---- Visit the pages, following internal links -----------------------------
const pages = new Map();
const queue = ['/'];
while (queue.length) {
  const path = queue.shift();
  if (pages.has(path)) continue;
  const html = await dump(path);
  pages.set(path, html);
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const clean = href.replace(/\/$/, '') || '/';
    // pages only: no files (images, scripts, favicon...)
    if (!clean.includes('.') && !pages.has(clean) && !queue.includes(clean)) queue.push(clean);
  }
}
const notFound = await dump(NOT_FOUND);

// Check: a page that ended up on the error screen (RouteError) must not be published
const broken = [...pages].filter(([, html]) => html.includes('Something went wrong')).map(([p]) => p);
if (broken.length) {
  await new Promise((resolve) => server.httpServer.close(resolve));
  console.error(`[prerender] ERROR: these pages show an error: ${broken.join(', ')}`);
  process.exit(1);
}

// Check: the email address must not end up in the saved HTML (see src/email.ts)
if ([...pages.values(), notFound].some((html) => html.includes('mailto:'))) {
  await new Promise((resolve) => server.httpServer.close(resolve));
  console.error('[prerender] ERROR: the email address is in the prerendered HTML');
  process.exit(1);
}

await new Promise((resolve) => server.httpServer.close(resolve));
rmSync(profileDir, { recursive: true, force: true });

// ---- Write the files -------------------------------------------------------
for (const [path, html] of pages) {
  // travel.html and not travel/index.html: Cloudflare Pages would redirect the latter to /travel/,
  // which is not the address in the canonical link and in the sitemap
  const file = join(DIST, path === '/' ? 'index.html' : `${path}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}
// Page for addresses that do not exist (Cloudflare Pages picks it up, with a 404 status)
writeFileSync(join(DIST, '404.html'), notFound);

// ---- Security headers ------------------------------------------------------
// Cloudflare Pages reads them from dist/_headers. The Content Security Policy only allows
// what the site really uses: its own files, the YouTube player (after a click) and the inline
// theme script, identified by its hash. JSON-LD blocks are data, not code: no hash needed.
const inlineScripts = new Set(
  [...pages.values(), notFound].flatMap((html) =>
    [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(([, code]) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`),
  ),
);
const csp = [
  "default-src 'self'",
  // wasm-unsafe-eval: the meshopt decoder of the 3D model is WebAssembly
  `script-src 'self' 'wasm-unsafe-eval' ${[...inlineScripts].join(' ')}`,
  // inline style attributes are used for proportions and project colors
  "style-src 'self' 'unsafe-inline'",
  // blob: textures extracted from the 3D model
  "img-src 'self' data: blob:",
  "connect-src 'self' blob:",
  "font-src 'self'",
  'frame-src https://www.youtube-nocookie.com',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join('; ');
writeFileSync(
  join(DIST, '_headers'),
  `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable
`,
);

// Sitemap: only with a domain, and without the pages marked noindex
const indexable = [...pages].filter(([, html]) => !/name="robots" content="noindex"/.test(html)).map(([p]) => p);
let robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
if (SITE_URL) {
  const urls = indexable.map((p) => `  <url><loc>${SITE_URL}${p === '/' ? '/' : p}</loc></url>`).join('\n');
  writeFileSync(
    join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  robots += `\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  writeFileSync(join(DIST, 'robots.txt'), robots);
} else {
  console.warn('[prerender] VITE_SITE_URL is not set: sitemap not generated (see .env.example).');
}

console.log(`[prerender] ${pages.size} pages + 404. Indexable: ${indexable.join(', ')}`);
