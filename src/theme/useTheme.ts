// =====================================================================
// THEME HOOK: reads and changes the day/night theme.
// The initial theme is already set by the script in index.html (data-theme attribute on <html>);
// this hook keeps it in sync with React and saves the visitor's choice.
// =====================================================================
import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

// Reads the theme currently applied to the document
const readTheme = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

// The visitor's saved choice, if any (reading throws when the browser blocks storage)
const savedTheme = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme);

  // Applies the theme to the document every time it changes
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // If the visitor never chose a theme, follow system theme changes in real time
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = (e: MediaQueryListEvent) => {
      if (!savedTheme()) setTheme(e.matches ? 'light' : 'dark');
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Flips the theme and saves the choice, which from now on wins over the system
  const toggle = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* localStorage not available (e.g. private browsing): the theme changes anyway */
      }
      return next;
    });
  }, []);

  return { theme, toggle };
}
