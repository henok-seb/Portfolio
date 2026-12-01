import { useEffect, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { Logo } from './Logo';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'activity', label: 'Activity', href: '#activity' },
];

export function Navbar({ theme, onToggleTheme, activeSection, onOpenPalette }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[2px] z-[60] bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <header className="sticky top-0 z-50 w-full bg-[#23272F] shadow-sm border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[70px] flex items-center justify-between">
          <a
            href="#top"
            onClick={closeMenu}
            className="flex items-center gap-3 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-md shrink-0"
          >
            <Logo className="w-10 h-10 shrink-0" />
            <span className="font-semibold text-base sm:text-lg tracking-tight text-white whitespace-nowrap">
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`text-sm lg:text-base font-medium transition-colors px-2 py-1 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    isActive
                      ? 'text-emerald-400'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="inline-flex items-center gap-2 text-xs font-mono text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 rounded-md px-2.5 py-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Search className="w-3.5 h-3.5 text-emerald-400" />
              <span>Jump</span>
              <kbd className="text-[11px] text-gray-400">Ctrl+K</kbd>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2 shadow-sm transition-all hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#23272F]"
            >
              Contact
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-300 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-transform duration-300 dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-transform duration-300 dark:rotate-0 dark:scale-100" />
            </button>
          </nav>

          {/* Mobile & Tablet Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-300 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-gray-200 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Drawer (Nexus Tutorial style) */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#23272F] border-t border-white/10 px-6 pb-5 pt-3">
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={closeMenu}
                  className={`py-1.5 text-base font-medium transition-colors ${
                    activeSection === link.id ? 'text-emerald-400' : 'text-gray-200 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={closeMenu}
                className="py-1.5 text-base font-medium text-emerald-400 hover:text-emerald-300"
              >
                Contact
              </a>
              <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                <span className="text-sm text-gray-400">
                  Theme: {theme === 'dark' ? 'Dark' : 'Light'}
                </span>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  className="relative inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Sun className="h-5 w-5 rotate-0 scale-100 transition-transform duration-300 dark:-rotate-90 dark:scale-0" />
                  <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-transform duration-300 dark:rotate-0 dark:scale-100" />
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
