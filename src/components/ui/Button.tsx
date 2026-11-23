import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { resolveExternalLink } from '../../utils/navigation';

interface ButtonProps {
  children: ReactNode;
  href?: string | null;
  onClick?: () => void;
  variant?: 'pill-arrow' | 'primary' | 'secondary';
  external?: boolean;
  disabledLabel?: string;
  className?: string;
  ariaLabel?: string;
}

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  external = false,
  disabledLabel = 'Coming soon',
  className = '',
  ariaLabel,
}: ButtonProps) {
  const isAnchor = href !== undefined;
  const resolved = isAnchor
    ? href && href.startsWith('#') && href.length > 1
      ? { isAvailable: true, href }
      : resolveExternalLink(href)
    : null;

  const isDisabled = isAnchor && (!resolved || !resolved.isAvailable || !resolved.href);

  if (variant === 'pill-arrow') {
    if (isDisabled) {
      return (
        <button
          type="button"
          disabled
          aria-disabled="true"
          aria-label={ariaLabel}
          className={`inline-flex min-h-[44px] cursor-not-allowed items-center gap-1.5 opacity-60 ${className}`}
        >
          <span className="inline-flex min-h-[44px] items-center rounded-full bg-ink/80 px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 dark:bg-ink-dark/80 dark:text-canvas-dark">
            {disabledLabel}
          </span>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink/80 text-white shrink-0 dark:bg-ink-dark/80 dark:text-canvas-dark">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>
      );
    }

    const content = (
      <>
        <span className="inline-flex min-h-[44px] items-center rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 group-hover:bg-cobalt-600 dark:bg-ink-dark dark:text-canvas-dark dark:group-hover:bg-cobalt-500 dark:group-hover:text-white">
          {children}
        </span>
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:bg-cobalt-600 dark:bg-ink-dark dark:text-canvas-dark dark:group-hover:bg-cobalt-500 dark:group-hover:text-white">
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </>
    );

    if (resolved?.href) {
      return (
        <a
          href={resolved.href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer' : undefined}
          aria-label={ariaLabel}
          className={`group inline-flex min-h-[44px] items-center gap-1 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt-600 ${className}`}
        >
          {content}
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className={`group inline-flex min-h-[44px] items-center gap-1 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt-600 ${className}`}
      >
        {content}
      </button>
    );
  }

  if (isDisabled) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-label={ariaLabel ?? `${String(children)} — ${disabledLabel}`}
        title={disabledLabel}
        className={`inline-flex min-h-[44px] cursor-not-allowed items-center justify-center gap-2 rounded-full border border-border-soft bg-chip/70 px-4 py-2 text-xs font-medium text-muted whitespace-nowrap shrink-0 dark:border-border-dark dark:bg-chip-dark/70 dark:text-muted-dark ${className}`}
      >
        <span>{children}</span>
        <span aria-hidden="true">·</span>
        <span>{disabledLabel}</span>
      </button>
    );
  }

  const baseStyles =
    variant === 'primary'
      ? 'bg-ink text-white hover:bg-cobalt-600 dark:bg-ink-dark dark:text-canvas-dark dark:hover:bg-cobalt-500 dark:hover:text-white'
      : 'border border-border-soft bg-surface text-ink hover:border-cobalt-600/50 hover:text-cobalt-600 dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:hover:border-cobalt-500/60 dark:hover:text-cobalt-500';

  if (resolved?.href) {
    return (
      <a
        href={resolved.href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        aria-label={ariaLabel}
        className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-600 ${baseStyles} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-600 ${baseStyles} ${className}`}
    >
      {children}
    </button>
  );
}
