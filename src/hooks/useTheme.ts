import { useCallback, useEffect, useState } from 'react';

/**
 * Theme management hook.
 *
 * - Defaults to 'light' when there's no saved preference (per product decision).
 * - Persists the user's explicit choice to localStorage so it survives reloads.
 * - Applies/removes the `dark` class on <html>, which tailwind.config.ts's
 *   `darkMode: 'class'` setting and index.css's CSS variables key off of.
 */

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'mts-theme';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }

  // No saved preference — default to light regardless of system preference.
  return 'light';
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  root.style.colorScheme = theme;
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);

  // Apply on mount and whenever theme changes.
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  return { theme, setTheme, toggleTheme };
}