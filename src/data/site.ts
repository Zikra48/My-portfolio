import type { AboutContent, NavItem, SiteMetadata } from '../types';

export const siteMetadata: SiteMetadata = {
  name: 'Zikra Haroon',
  role: 'Mathematics Student · AI Application Developer',
  headline: 'Turning Ideas into Intelligent Solutions.',
  introGreeting: "Hey, I'm Zikra Haroon.",
  title: 'Zikra Haroon — Mathematics Student & AI Application Developer',
  description:
    'Personal portfolio of Zikra Haroon, Mathematics student exploring Data Analytics, Machine Learning, Generative AI, and Software Development.',
  canonicalUrl: 'https://zikra48.github.io/My-portfolio/',
  copyrightYear: 2026,
};

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'learning', label: 'Learning', href: '#learning' },
];

export const aboutContent: AboutContent = {
  kicker: 'About Me',
  statement:
    'I combine analytical thinking from mathematics with data analytics, machine learning, and generative AI to build practical applications that solve real-world problems.',
  ctaLabel: 'Get In Touch',
  ctaHref: '#contact',
  bioNote:
    'Studying mathematics has shaped how I break down complex problems—clarifying variables, testing logic, and turning ideas into dependable software.',
  bentoCards: [
    {
      id: 'background',
      label: 'Academic Background',
      sublabel: 'Bahauddin Zakariya University',
      value: 'BS Math',
    },
    {
      id: 'projects-count',
      label: 'Featured Builds',
      sublabel: 'AI & decision-support tools',
      value: '4 Projects',
    },
    {
      id: 'approach',
      label: 'Problem-Solving Focus',
      sublabel: 'Practical applications built for real-world utility and clarity',
      value: 'Applied',
    },
  ],
  focusCardTitle: 'Analytical Thinking, Clean Execution',
  focusTags: [
    'Data Analytics',
    'Machine Learning',
    'Generative AI',
    'Software Development',
  ],
};
