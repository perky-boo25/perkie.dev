import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../../data/profile';
import type { Theme } from '../../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onSelectTheme: (mode: Theme) => void;
}

// Navigation items shown in both the desktop bar and mobile dropdown
const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'toolbox', label: 'Toolbox', href: '#toolbox' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

// Checks the current scroll position to figure out which section is in view
function getCurrentSection(): string {
  const scrollPos = window.scrollY + 140;

  for (let i = navLinks.length - 1; i >= 0; i--) {
    const section = document.getElementById(navLinks[i].id);
    if (section && section.offsetTop <= scrollPos) {
      return navLinks[i].id;
    }
  }

  return 'home';
}

// Sticky top navigation bar with scroll-spy underline, Light/Dark switch, and mobile drawer
export function Navbar({ theme, onSelectTheme }: NavbarProps) {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Adds a frosted border when scrolled and highlights the active section link
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      setActiveId(getCurrentSection());
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Allows closing the mobile menu by pressing the Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className={`nav-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner">
        {/* Monogram logo linking back to the top of the page */}
        <a href="#home" className="nav-logo" aria-label="Back to top">
          {profile.logo}
        </a>

        {/* Desktop navigation links with active underline indicator */}
        <nav aria-label="Main navigation" className="nav-links">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`nav-link ${activeId === link.id ? 'is-active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Segmented Light/Dark theme switch + mobile hamburger button */}
        <div className="nav-controls">
          <div role="group" aria-label="Theme switcher" className="theme-switch">
            <button
              type="button"
              onClick={() => onSelectTheme('light')}
              aria-pressed={theme === 'light'}
              className={`theme-btn ${theme === 'light' ? 'is-active' : ''}`}
            >
              <Sun className="theme-icon" aria-hidden="true" />
              <span>Light</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={`theme-btn ${theme === 'dark' ? 'is-active' : ''}`}
            >
              <Moon className="theme-icon" aria-hidden="true" />
              <span>Dark</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X className="menu-icon" /> : <Menu className="menu-icon" />}
          </button>
        </div>
      </div>

      {/* Collapsible mobile menu drawer (visible only on small screens) */}
      {menuOpen && (
        <nav id="mobile-menu" aria-label="Mobile navigation" className="mobile-drawer">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`mobile-link ${activeId === link.id ? 'is-active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
