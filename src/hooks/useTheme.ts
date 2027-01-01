import { useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

// Key used to store the visitor's theme choice in browser localStorage
const STORAGE_KEY = 'ps-theme';

// Reads the saved theme from localStorage on page load (defaults to light mode)
function loadTheme(): Theme {
  if (typeof window === 'undefined') return 'light';

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore errors if browser privacy settings block localStorage
  }

  return 'light';
}

// Custom hook that manages Light/Dark mode and syncs it with <html> and localStorage
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(loadTheme);

  // Whenever theme changes, update the <html> attributes so CSS variables switch immediately
  useEffect(() => {
    const page = document.documentElement;
    page.setAttribute('data-theme', theme);
    page.classList.toggle('dark', theme === 'dark');

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in private browsing mode
    }
  }, [theme]);

  // Helper to flip directly between light and dark mode
  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  };

  return { theme, setTheme, toggleTheme };
}
