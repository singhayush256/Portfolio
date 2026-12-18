import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data/portfolio';

interface NavbarProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
}

export function Navbar({ menuOpen, onToggleMenu, onCloseMenu }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, onCloseMenu]);

  useEffect(() => {
    const ids = ['home', ...navLinks.map((link) => link.href.replace('#', ''))];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home" aria-label={`${profile.name} — Back to top`}>
          Ayush Singh<span>.</span>
        </a>
        <nav aria-label="Primary navigation">
          {navLinks.map((item) => {
            const targetId = item.href.replace('#', '');
            const isActive = activeId === targetId;
            return (
              <a
                key={item.href}
                href={item.href}
                className={isActive ? 'active' : undefined}
                aria-current={isActive ? 'location' : undefined}
              >
                {item.label}
              </a>
            );
          })}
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
          {navLinks.map((item) => {
            const targetId = item.href.replace('#', '');
            const isActive = activeId === targetId;
            return (
              <a
                key={item.href}
                onClick={onCloseMenu}
                href={item.href}
                className={isActive ? 'active' : undefined}
                aria-current={isActive ? 'location' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </>
  );
}
