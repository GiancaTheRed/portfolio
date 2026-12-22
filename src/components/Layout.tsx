// =====================================================================
// LAYOUT shared by all views: "skip to content" link, header, content, footer.
// <ScrollRestoration> handles scrolling between views:
//   - new view → starts from the top
//   - "back" button → returns to the previous position
//   - link with an anchor (/#developer) → scrolls to the section
// After scrolling, the anchor is removed from the address: this way reloading the page
// keeps the current position instead of jumping back to the section clicked before.
// =====================================================================
import { useEffect, useLayoutEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation, useNavigate } from 'react-router';
import { Footer } from './Footer';
import { Header } from './Header';
import { keepSectionInPlace } from './keepSectionInPlace';

// Smooth scrolling only towards sections (#developer, ...): page changes stay instant.
// The attribute turns on when there is an anchor and off when the anchor is removed,
// that is, when scrolling is over. It must come BEFORE <ScrollRestoration>: effects of
// siblings run in order, and the style must already be active when scrolling starts.
function SmoothForAnchors() {
  const { hash } = useLocation();
  useLayoutEffect(() => {
    document.documentElement.toggleAttribute('data-smooth-scroll', Boolean(hash));
  }, [hash]);
  return null;
}

export function Layout() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  // Anchor present: ScrollRestoration starts the (smooth) scroll to the section.
  // The address is cleaned only when scrolling is over, otherwise the navigation would interrupt it.
  // (replace: adds no step to the history; preventScrollReset: does not go back to the top)
  useEffect(() => {
    if (!hash) return;
    keepSectionInPlace(hash.slice(1));
    const clean = () => navigate(pathname, { replace: true, preventScrollReset: true });
    // 'scrollend' marks the end of scrolling; the timer covers browsers that do not support it
    // and the case where the section is already visible (no scrolling, no event)
    const timer = window.setTimeout(clean, 3000);
    const onEnd = () => {
      window.clearTimeout(timer);
      clean();
    };
    window.addEventListener('scrollend', onEnd, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scrollend', onEnd);
    };
  }, [hash, pathname, navigate]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <SmoothForAnchors />
      {/* The first page opened in a tab always has the key "default": without the path, a page opened
          from its address would start at the scroll position of the page visited before it */}
      <ScrollRestoration getKey={({ key, pathname }) => (key === 'default' ? pathname : key)} />
    </>
  );
}
