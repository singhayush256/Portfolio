import { useEffect } from 'react';
import { navLinks, profile } from '../data/portfolio';

interface NavbarProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
}

export function Navbar({ menuOpen, onToggleMenu, onCloseMenu }: NavbarProps) {
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, onCloseMenu]);

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home" aria-label={`${profile.name} — Back to top`}>
          Ayush Singh<span>.</span>
        </a>
        <nav aria-label="Primary navigation">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="hamb"
          onClick={onToggleMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? '×' : '☰'}
        </button>
      </header>

      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation">
          {navLinks.map((item) => (
            <a key={item.href} onClick={onCloseMenu} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
