interface SectionHeadingProps {
  kicker: string;
  heading: string;
  subtitle?: string;
}

export function SectionKickerIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className="h-4 w-4 shrink-0 text-cobalt-600 dark:text-cobalt-500"
      aria-hidden="true"
    >
      <path
        d="M8 1.25L9.75 5.75L14.25 4.25L11.25 8L14.25 11.75L9.75 10.25L8 14.75L6.25 10.25L1.75 11.75L4.75 8L1.75 4.25L6.25 5.75L8 1.25Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SectionHeading({ kicker, heading, subtitle }: SectionHeadingProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
      <div className="flex items-center gap-2 lg:col-span-4 lg:pt-2">
        <SectionKickerIcon />
        <span className="text-sm font-medium text-ink dark:text-ink-dark">{kicker}</span>
      </div>

      <div className="lg:col-span-8">
        <h2 className="section-display-title font-semibold text-ink dark:text-ink-dark">
          {heading}
        </h2>
        {subtitle && (
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted dark:text-muted-dark">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
