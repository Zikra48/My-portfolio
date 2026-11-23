import { useEffect, useState } from 'react';
import type { SectionId } from '../types';
import { pickActiveSection, type SectionVisibility } from '../utils/navigation';

export function useActiveSection(sectionIds: SectionId[]): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>(sectionIds[0] ?? 'home');

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const ratios = new Map<SectionId, SectionVisibility>();
    for (const id of sectionIds) {
      ratios.set(id, { id, ratio: 0, top: 0 });
    }

    const updateFromScroll = () => {
      if (window.scrollY < 140) {
        setActiveSection(sectionIds[0] ?? 'home');
      } else {
        setActiveSection(pickActiveSection(Array.from(ratios.values()), sectionIds[0] ?? 'home'));
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          ratios.set(id, {
            id,
            ratio: entry.intersectionRatio,
            top: entry.boundingClientRect.top,
          });
        }
        updateFromScroll();
      },
      {
        rootMargin: '-18% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    for (const el of elements) {
      observer.observe(el);
    }

    window.addEventListener('scroll', updateFromScroll, { passive: true });
    updateFromScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateFromScroll);
    };
  }, [sectionIds]);

  return activeSection;
}
