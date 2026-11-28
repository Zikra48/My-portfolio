import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems, siteMetadata } from '../../data/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrolled } from '../../hooks/useScrolled';
import type { ThemeMode } from '../../types';
import { Button } from '../ui/Button';
import { ThemeToggle } from '../ui/ThemeToggle';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const TRACKED_SECTIONS = [...navItems.map((item) => item.id), 'contact'] as const;

// ML page lives at public/ml/index.html (separate static page, not a scroll section)
const ML_HREF = `${import.meta.env.BASE_URL}ml/`;

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const isScrolled = useScrolled(24);
  const activeSection = useActiveSection([...TRACKED_SECTIONS]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? 'border-b border-border-soft/80 bg-surface/85 backdrop-blur-md dark:border-border-dark dark:bg-canvas-dark/90'
          : 'bg-hero-top/75 backdrop-blur-sm dark:bg-[#12182B]/80'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-6 lg:px-10">
        {/* Left: Cobalt badge + wordmark + inline nav links */}
        <div className="flex items-center gap-8 lg:gap-10">
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt-600"
          >
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cobalt-600 text-white shadow-sm"
              aria-hidden="true"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3L20 7.75V16.25L12 21L4 16.25V7.75L12 3Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.5 9.5H15.5L8.5 15H15.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-ink dark:text-ink-dark">
              {siteMetadata.name}
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`py-2 text-sm whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt-600 ${
                    isActive
                      ? 'font-semibold text-ink dark:text-ink-dark'
                      : 'font-medium text-muted hover:text-ink dark:text-muted-dark dark:hover:text-ink-dark'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={ML_HREF}
              className="py-2 text-sm whitespace-nowrap shrink-0 font-medium text-muted transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt-600 dark:text-muted-dark dark:hover:text-ink-dark"
            >
              ML
            </a>
          </nav>
        </div>

        {/* Right: Theme toggle + Get In Touch pill-arrow button + mobile menu trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <div className="hidden md:block">
            <Button href="#contact" variant="pill-arrow">
              Get In Touch
            </Button>
          </div>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-border-soft bg-surface text-ink transition-colors hover:border-cobalt-600/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-600 dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible mobile menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-border-soft bg-surface px-5 py-4 shadow-lg md:hidden dark:border-border-dark dark:bg-surface-dark"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {[...navItems, { id: 'contact' as const, label: 'Contact', href: '#contact' as const }].map(
              (item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-[44px] items-center rounded-xl px-4 text-base transition-colors ${
                      isActive
                        ? 'bg-chip font-semibold text-ink dark:bg-chip-dark dark:text-ink-dark'
                        : 'font-medium text-muted hover:bg-chip/60 hover:text-ink dark:text-muted-dark dark:hover:bg-chip-dark/60 dark:hover:text-ink-dark'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              }
            )}
            <a
              href={ML_HREF}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-4 text-base font-medium text-muted transition-colors hover:bg-chip/60 hover:text-ink dark:text-muted-dark dark:hover:bg-chip-dark/60 dark:hover:text-ink-dark"
            >
              ML
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}