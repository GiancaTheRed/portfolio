// =====================================================================
// Loads a heavy component only when it is about to enter the viewport.
// Until then it shows a fallback.
// It also loads as soon as the browser is idle (after the page has loaded):
// this way it is ready when jumping to a section further down, and the page does not change
// height while scrolling (the scroll would end in the wrong place).
// =====================================================================
import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { isPrerender } from '../prerender';

type Props = {
  name: string;
  children: ReactNode;
  fallback: ReactNode;
  margin?: string;
  // Do not load while pages are being prerendered (scripts/prerender.mjs):
  // for demos that make no sense in static HTML (e.g. 3D, which has no WebGL there)
  skipPrerender?: boolean;
};

// Components already loaded during this visit: back on the home they show up immediately,
// without the fallback (otherwise the height would change and anchors would land off target)
const loaded = new Set<string>();

export function LazyWhenVisible({ name, children, fallback, margin = '400px', skipPrerender }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(() => loaded.has(name));

  useEffect(() => {
    const el = ref.current;
    if (!el || visible || (skipPrerender && isPrerender)) return;
    // Browsers without IntersectionObserver: load right away
    if (!('IntersectionObserver' in window)) return setVisible(true);
    // Loading during idle time (Safari has no requestIdleCallback: a timer is used)
    const show = () => setVisible(true);
    const hasIdle = typeof window.requestIdleCallback === 'function';
    const idle = hasIdle ? window.requestIdleCallback(show, { timeout: 3000 }) : setTimeout(show, 1500);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (hasIdle) window.cancelIdleCallback(idle as number);
      else clearTimeout(idle);
    };
  }, [visible, margin, skipPrerender]);

  if (visible) loaded.add(name);
  return <div ref={ref}>{visible ? <Suspense fallback={fallback}>{children}</Suspense> : fallback}</div>;
}
