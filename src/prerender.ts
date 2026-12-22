// True while scripts/prerender.mjs is saving the pages (it sets this user agent)
export const isPrerender = typeof navigator !== 'undefined' && (navigator.userAgent ?? '').includes('(Prerender)');
