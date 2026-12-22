// =====================================================================
// NOT FOUND PAGE: for addresses that match no view.
// =====================================================================
import { Button } from '../components/Button';
import { Seo } from '../components/Seo';

export function NotFound() {
  return (
    <div className="container" style={{ paddingBlock: '96px' }}>
      <Seo title="Page not found · Giancarlo Avalle" description="This page does not exist, or it has moved." noindex />
      <h1 style={{ fontSize: 'clamp(36px, 6vw, 56px)' }}>Page not found</h1>
      <p style={{ color: 'var(--muted)', margin: '16px 0 28px' }}>This page does not exist, or it has moved.</p>
      <Button href="/" variant="primary">
        Back to home
      </Button>
    </div>
  );
}
