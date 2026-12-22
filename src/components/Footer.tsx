// =====================================================================
// FOOTER: essential contacts and current year.
// =====================================================================
import { profile } from '../data/profile';
import { emailHref } from '../email';
import { SocialLinks } from './SocialLinks';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className={styles.links}>
          <a href={emailHref} className={styles.email} title="Email">
            {/* Envelope: the flap and the body, separated by a thin gap */}
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
              <path d="M3 4h18a2 2 0 0 1 1.9 1.4L12 12.6 1.1 5.4A2 2 0 0 1 3 4Z" />
              <path d="M1 7.7l11 7.2 11-7.2V18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7.7Z" />
            </svg>
            <span className="sr-only">Email</span>
          </a>
          <SocialLinks compact />
        </div>
      </div>
    </footer>
  );
}
