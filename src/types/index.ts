export type ThemeMode = 'light' | 'dark';

export type SectionId = 'home' | 'about' | 'skills' | 'projects' | 'learning' | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export interface SiteMetadata {
  name: string;
  role: string;
  headline: string;
  introGreeting: string;
  title: string;
  description: string;
  canonicalUrl: string;
  copyrightYear: number;
}

export interface AboutStatCard {
  id: string;
  label: string;
  sublabel: string;
  value: string;
}

export interface AboutContent {
  kicker: string;
  statement: string;
  ctaLabel: string;
  ctaHref: `#${SectionId}`;
  focusCardTitle: string;
  focusTags: string[];
  bentoCards: AboutStatCard[];
  bioNote: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export type ProjectVisualKind =
  | 'examsphere'
  | 'quiz-generator'
  | 'decisionverse'
  | 'studyflow';

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status: string | null;
  visualKind: ProjectVisualKind;
  githubUrl: string | null;
  liveDemoUrl: string | null;
}

export interface LearningEntry {
  id: string;
  category: string;
  title: string;
  providerOrContext: string;
  statusLabel: string;
  summary: string;
  isPlaceholder: boolean;
}

export interface ContactChannel {
  id: 'github' | 'portfolio' | 'linkedin' | 'email';
  label: string;
  displayValue: string;
  href: string | null;
  isExternal: boolean;
}

export interface ContactContent {
  kicker: string;
  heading: string;
  description: string;
  channels: ContactChannel[];
}
