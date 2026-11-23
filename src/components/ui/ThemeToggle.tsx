import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../../types';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-soft bg-surface text-ink transition-colors duration-150 hover:border-cobalt-600/50 hover:text-cobalt-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-600 dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:hover:border-cobalt-500/60 dark:hover:text-cobalt-500"
    >
      {isDark ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
