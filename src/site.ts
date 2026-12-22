// =====================================================================
// SITE ADDRESS: used for SEO and social previews (canonical links, preview image,
// sitemap). Set it in the .env file with VITE_SITE_URL=https://domain.
// Without it, canonical links and the sitemap are not generated.
// =====================================================================
export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, '');
export const SITE_NAME = 'Giancarlo Avalle';
