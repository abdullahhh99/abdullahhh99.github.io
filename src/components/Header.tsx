import { useEffect, useState } from 'react';
import { profile, sections } from '../data';
import { MenuIcon, MoonIcon, SunIcon } from './Icons';

type Theme = 'light' | 'dark';

function toggleTheme() {
  const root = document.documentElement;
  const next: Theme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  root.setAttribute('data-theme', next);
  try {
    localStorage.setItem('maa-theme', next);
  } catch {
    /* storage can be blocked (private mode); the theme still switches for this visit */
  }
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Highlight the nav link of the section currently in the middle of the screen.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="top">
      <div className="wrap">
        <a className="brand" href="#top">{profile.shortName}</a>
        <nav className={`sections${menuOpen ? ' open' : ''}`} id="nav" aria-label="Sections">
          {sections.map((s) => (
            <a
              key={s.href}
              href={s.href}
              className={active === s.href.slice(1) ? 'on' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {s.label}
            </a>
          ))}
        </nav>
        <button
          className="theme-btn menu-btn"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <MenuIcon />
        </button>
        <button className="theme-btn t" aria-label="Switch between light and dark theme" onClick={toggleTheme}>
          <MoonIcon />
          <SunIcon />
        </button>
      </div>
    </header>
  );
}
