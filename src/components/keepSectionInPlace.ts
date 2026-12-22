// =====================================================================
// After a jump to a section, the page above it can still grow (the live demos load late):
// the section would slide away. This keeps it in place until the visitor
// scrolls, taps or presses a key, or the time is over.
// =====================================================================
const MAX_MS = 10_000;
const USER_EVENTS = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;

let stopPrevious = () => {};

export function keepSectionInPlace(id: string) {
  stopPrevious();
  const section = document.getElementById(id);
  const main = document.getElementById('main');
  if (!section || !main || !('ResizeObserver' in window)) return;

  let height = main.offsetHeight;
  const observer = new ResizeObserver(() => {
    if (main.offsetHeight === height) return;
    height = main.offsetHeight;
    if (section.isConnected) section.scrollIntoView();
    else stop();
  });
  const stop = () => {
    observer.disconnect();
    window.clearTimeout(timer);
    USER_EVENTS.forEach((name) => window.removeEventListener(name, stop));
  };
  const timer = window.setTimeout(stop, MAX_MS);
  USER_EVENTS.forEach((name) => window.addEventListener(name, stop, { passive: true }));
  observer.observe(main);
  stopPrevious = stop;
}
