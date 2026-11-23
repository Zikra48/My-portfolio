import type { SectionId } from '../types';

export interface ResolvedExternalLink {
  isAvailable: boolean;
  href: string | undefined;
}

export function resolveExternalLink(rawUrl: string | null | undefined): ResolvedExternalLink {
  if (!rawUrl) {
    return { isAvailable: false, href: undefined };
  }
  const trimmed = rawUrl.trim();
  if (
    !trimmed ||
    trimmed === '#' ||
    trimmed.toUpperCase().includes('TODO') ||
    trimmed.startsWith('[')
  ) {
    return { isAvailable: false, href: undefined };
  }
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:')
  ) {
    return { isAvailable: true, href: trimmed };
  }
  return { isAvailable: false, href: undefined };
}

export interface SectionVisibility {
  id: SectionId;
  ratio: number;
  top: number;
}

export function pickActiveSection(
  entries: SectionVisibility[],
  fallback: SectionId = 'home'
): SectionId {
  const visible = entries.filter((entry) => entry.ratio > 0);
  if (visible.length > 0) {
    visible.sort((a, b) => {
      if (b.ratio !== a.ratio) {
        return b.ratio - a.ratio;
      }
      return Math.abs(a.top) - Math.abs(b.top);
    });
    return visible[0]!.id;
  }

  if (entries.length === 0) {
    return fallback;
  }

  const aboveOrAtTop = entries.filter((entry) => entry.top <= 140);
  if (aboveOrAtTop.length > 0) {
    aboveOrAtTop.sort((a, b) => b.top - a.top);
    return aboveOrAtTop[0]!.id;
  }

  return fallback;
}
