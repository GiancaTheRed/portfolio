// =====================================================================
// Sticky HEADER: logo (back to home), links to the sections and theme toggle.
// On narrow screens the links move to a menu, opened by a button.
// The menu closes after choosing a link, tapping outside, moving on with Tab or pressing Escape.
// =====================================================================
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ThemeToggle } from '../theme/ThemeToggle';
import { OwlLogo } from './OwlLogo';
import styles from './Header.module.css';

// Navigation items: they point to the anchors of the home sections
const navItems = [
  { label: 'Developer', to: '/#developer' },
  { label: 'Games & XR', to: '/#games' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Video', to: '/#media' },
  { label: 'Travel', to: '/#travel' },
  { label: 'Contact', to: '/#contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={styles.header}
      onBlur={(e) => {
        // Focus moved out of the header (relatedTarget is empty when nothing receives it)
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} aria-label="Giancarlo Avalle, home" onClick={() => setOpen(false)}>
          {/* Owl in SVG: its colors change with the theme through CSS variables */}
          <OwlLogo className={styles.owl} />
          <span>
            giancarlo<span className={styles.dot}>.</span>avalle
          </span>
        </Link>
        {/* Visible on narrow screens only. It comes before the links, so Tab goes from the button to the menu */}
        <button
          ref={buttonRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
        <nav id="main-nav" aria-label="Main" className={`${styles.nav} ${open ? styles.open : ''}`}>
          <ul>
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
