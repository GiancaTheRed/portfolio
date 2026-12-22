# Giancarlo Avalle · Portfolio

![Giancarlo Avalle, Frontend Engineer and Creative Technologist](public/og-image.png)

The source code of my personal website, [giancarloavalle.com](https://giancarloavalle.com): frontend work, VR games, world building, videos and travel photography.

Built with React 19, TypeScript, Vite and CSS Modules. No UI library and no backend.

Developed with AI assistance (Claude Code). Concept, design decisions, creative direction and photography are mine.

## What to look at

- **The honeycomb** (`src/demos/bees`): US honey bee colonies from 2015 to 2026, one cell per state. The more colonies, the more honey in the cell. React renders the markup, d3 takes care of scales and transitions, and the geometry is plain, tested functions.
- **Barbino, the owl** (`src/demos/owl`): an interactive 3D model in three.js. The model is compressed with meshopt and loads separately, so it does not slow down the first view of the page.
- **Light and dark theme**: follows the system setting, remembers the visitor's choice and is applied before the first paint.
- **Content as data** (`src/data`): projects, videos and trips are typed objects. Adding a project there creates its card, its hexagon and its page.

## Run it

You need Node 20.11 or later.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Type check, build and prerendering into `dist` |
| `npm run preview` | Serves `dist` locally |
| `npm test` | Tests |
| `npm run typecheck` | Type check only |

`npm run images` and `npm run owl` create the optimized files in `public` from the originals, which are not in this repository. Their output is already committed, so you do not need them to run the site.

## How the build works

The site is a single page app, but previews on LinkedIn, WhatsApp or Slack do not run JavaScript. After the Vite build, `scripts/prerender.mjs` opens every page in headless Chrome and saves its HTML, then writes `robots.txt`, `sitemap.xml` and the security headers (`_headers`, in the Cloudflare Pages format).

- **Chrome is required** for this step. The default path is the macOS one; elsewhere, set `CHROME_PATH`. Without Chrome the build completes, but pages are not prerendered and the headers are not written.
- **Site address**: copy `.env.example` to `.env` and set `VITE_SITE_URL`. Canonical links, the sitemap and the social preview image depend on it.
- **New external services** must be added to the Content Security Policy in the same script, or the browser will block them.

## Tests

The tests check the content and the chart: every image exists and has a description, external links use https, video ids are well formed, page addresses are unique, and the honey level always stays inside its cell.

## Structure

```
src/
  components/   shared interface pieces
  data/         texts, projects, videos, trips
  demos/        bee chart and 3D owl
  pages/        routes
  sections/     sections of the home page
  theme/        light and dark theme
scripts/        prerendering, image and model optimization
tests/          Vitest
```

## Credits

- **Quest for Verdurbo**: character design and 3D art by Günışığı Cihangir and Hazal Sarısaltık.
- **Bee data**: USDA National Agricultural Statistics Service, [Honey Bee Colonies reports](https://esmis.nal.usda.gov/publication/honey-bee-colonies), 2016 to 2026.
- **Fonts**: Zen Dots and Reenie Beanie, through Fontsource.

Texts, photos, videos, renders and 3D models are not free to reuse. They belong to their respective authors.
