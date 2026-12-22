// =====================================================================
// VIEW ERROR.
// Typical case: the site was updated while the page was open, and the browser asks for
// a file of the previous version that no longer exists. The page reloads, but at most
// once every 10 seconds (the time saved in sessionStorage avoids endless reloads
// if the file is really missing); otherwise a message is shown.
// =====================================================================
import { useEffect } from 'react';
import { useRouteError } from 'react-router';
import { Button } from '../components/Button';

const CHUNK_ERROR = /dynamically imported module|module script failed|error loading dynamically/i;

export function RouteError() {
  const error = useRouteError();
  const message = error instanceof Error ? error.message : String(error);
  const isStale = CHUNK_ERROR.test(message);

  useEffect(() => {
    if (!isStale) return;
    try {
      const last = Number(sessionStorage.getItem('reloaded-after-update') ?? 0);
      if (Date.now() - last < 10_000) return;
      sessionStorage.setItem('reloaded-after-update', String(Date.now()));
    } catch {
      return; // storage blocked: without the timestamp the page could reload forever
    }
    window.location.reload();
  }, [isStale]);

  return (
    <div className="container" style={{ paddingBlock: '96px' }}>
      <title>Something went wrong · Giancarlo Avalle</title>
      <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)' }}>Something went wrong</h1>
      <p style={{ color: 'var(--muted)', margin: '16px 0 28px' }}>
        {isStale ? 'The site has just been updated. Reloading the page should fix it.' : 'This page could not be loaded.'}
      </p>
      <Button href="/" variant="primary">
        Back to home
      </Button>
    </div>
  );
}
