// =====================================================================
// Reusable LINK BUTTON.
// - href starting with "/" → internal link handled by React Router (no page reload)
// - any other href → normal link; external ones open in a new tab
// Variants: "primary" (filled orange) and "ghost" (border only).
// =====================================================================
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import styles from './Button.module.css';

type Props = {
  // Undefined only for the email link in the prerendered HTML (see src/email.ts)
  href?: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
};

export function Button({ href, children, variant = 'ghost' }: Props) {
  const className = `${styles.button} ${styles[variant]}`;
  const isInternal = href?.startsWith('/');
  const isExternal = /^https?:\/\//.test(href ?? '');

  if (href && isInternal) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={className}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {/* Notice for screen readers when the link opens a new tab */}
      {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
