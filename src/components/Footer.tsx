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
          <a href={emailHref}>Email</a>
          <SocialLinks compact />
        </div>
      </div>
    </footer>
  );
}
