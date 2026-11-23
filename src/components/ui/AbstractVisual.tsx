import type { ProjectVisualKind } from '../../types';

interface AbstractVisualProps {
  kind: ProjectVisualKind | 'hero-arch';
  title?: string;
}

export function AbstractVisual({ kind, title }: AbstractVisualProps) {
  if (kind === 'hero-arch') {
    return (
      <svg
        viewBox="0 0 360 400"
        className="block h-full w-full select-none"
        role="img"
        aria-label="Abstract mathematical orbital emblem for Zikra Haroon"
      >
        <defs>
          <linearGradient id="archCobaltFade" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2D5BFF" />
            <stop offset="68%" stopColor="#6F8EFF" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#D7DCEB" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M 18 400 L 18 180 A 162 162 0 0 1 342 180 L 342 400 Z"
          fill="url(#archCobaltFade)"
        />

        {/* Crisp white mathematical geometry inside cobalt arch */}
        <circle cx="180" cy="186" r="106" fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.25" />
        <circle cx="180" cy="186" r="68" fill="none" stroke="#FFFFFF" strokeOpacity="0.48" strokeWidth="1.25" strokeDasharray="6 6" />
        <line x1="68" y1="186" x2="292" y2="186" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
        <line x1="180" y1="74" x2="180" y2="298" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
        <path
          d="M 88 228 Q 134 114 180 186 T 272 142"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="180" cy="186" r="5" fill="#FFFFFF" />
        <circle cx="272" cy="142" r="4" fill="#FFFFFF" fillOpacity="0.85" />
        <circle cx="88" cy="228" r="4" fill="#FFFFFF" fillOpacity="0.85" />

        <text
          x="180"
          y="336"
          textAnchor="middle"
          fill="currentColor"
          className="text-ink/75 dark:text-ink-dark/85"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
          fontSize="11.5"
          letterSpacing="0.07em"
        >
          ZIKRA HAROON · MATH &amp; AI
        </text>
      </svg>
    );
  }

  const label = title ? `${title} abstract visual` : 'Abstract project visual';

  if (kind === 'examsphere') {
    return (
      <svg viewBox="0 0 360 180" className="block h-full w-full select-none" role="img" aria-label={label}>
        <rect width="360" height="180" fill="#2D5BFF" fillOpacity="0.08" />
        <rect x="44" y="34" width="128" height="112" rx="12" fill="none" stroke="#2D5BFF" strokeOpacity="0.45" strokeWidth="1.5" />
        <line x1="64" y1="62" x2="152" y2="62" stroke="#2D5BFF" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="64" y1="86" x2="136" y2="86" stroke="#2D5BFF" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        <line x1="64" y1="108" x2="124" y2="108" stroke="#2D5BFF" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        <circle cx="256" cy="90" r="46" fill="none" stroke="#2D5BFF" strokeOpacity="0.32" strokeWidth="1.5" />
        <circle cx="256" cy="90" r="24" fill="#2D5BFF" fillOpacity="0.16" stroke="#2D5BFF" strokeWidth="1.5" />
        <circle cx="256" cy="90" r="5" fill="#2D5BFF" />
      </svg>
    );
  }

  if (kind === 'quiz-generator') {
    return (
      <svg viewBox="0 0 360 180" className="block h-full w-full select-none" role="img" aria-label={label}>
        <rect width="360" height="180" fill="#2D5BFF" fillOpacity="0.08" />
        {[0, 1, 2].map((row) => (
          <g key={row}>
            <rect
              x="64"
              y={38 + row * 40}
              width="232"
              height="24"
              rx="8"
              fill={row === 1 ? '#2D5BFF' : 'none'}
              fillOpacity={row === 1 ? 0.14 : 0}
              stroke="#2D5BFF"
              strokeOpacity={row === 1 ? 0.85 : 0.3}
              strokeWidth="1.4"
            />
            <circle cx="82" cy={50 + row * 40} r="4" fill="#2D5BFF" fillOpacity={row === 1 ? 1 : 0.4} />
          </g>
        ))}
      </svg>
    );
  }

  if (kind === 'decisionverse') {
    return (
      <svg viewBox="0 0 360 180" className="block h-full w-full select-none" role="img" aria-label={label}>
        <rect width="360" height="180" fill="#2D5BFF" fillOpacity="0.08" />
        <line x1="58" y1="90" x2="138" y2="90" stroke="#2D5BFF" strokeWidth="2" />
        <path d="M 138 90 L 214 48 L 296 42" fill="none" stroke="#2D5BFF" strokeOpacity="0.4" strokeWidth="1.5" />
        <path d="M 138 90 L 218 90 L 298 90" fill="none" stroke="#2D5BFF" strokeWidth="2.2" />
        <path d="M 138 90 L 214 132 L 296 138" fill="none" stroke="#2D5BFF" strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx="138" cy="90" r="5" fill="#2D5BFF" />
        <circle cx="298" cy="90" r="6" fill="#2D5BFF" />
        <circle cx="296" cy="42" r="4" fill="#2D5BFF" fillOpacity="0.45" />
        <circle cx="296" cy="138" r="4" fill="#2D5BFF" fillOpacity="0.45" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 180" className="block h-full w-full select-none" role="img" aria-label={label}>
      <rect width="360" height="180" fill="#2D5BFF" fillOpacity="0.08" />
      <path
        d="M 60 132 L 60 104 L 128 104 L 128 76 L 204 76 L 204 48 L 292 48"
        fill="none"
        stroke="#2D5BFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="60" cy="104" r="4.5" fill="#2D5BFF" />
      <circle cx="128" cy="76" r="4.5" fill="#2D5BFF" />
      <circle cx="204" cy="48" r="4.5" fill="#2D5BFF" />
      <circle cx="292" cy="48" r="5.5" fill="#2D5BFF" />
    </svg>
  );
}
