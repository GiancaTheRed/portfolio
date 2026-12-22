// =====================================================================
// Sticky HEADER: logo (back to home), links to the sections and theme toggle.
// On narrow screens the links move to a second row that scrolls sideways.
// =====================================================================
import { Link } from 'react-router';
import { ThemeToggle } from '../theme/ThemeToggle';
import { OwlLogo } from './OwlLogo';
import styles from './Header.module.css';

// Navigation items: they point to the anchors of the home sections
const navItems = [
  { label: 'Developer', to: '/#developer' },
  { label: 'Games & XR', to: '/#games' },
  { label: 'Video', to: '/#media' },
  { label: 'Travel', to: '/#travel' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Contact', to: '/#contact' },
];

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} aria-label="Giancarlo Avalle, home">
          {/* Owl in SVG: its colors change with the theme through CSS variables */}
          <OwlLogo className={styles.owl} />
          <span>
            giancarlo<span className={styles.dot}>.</span>avalle
          </span>
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          <ul>
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
