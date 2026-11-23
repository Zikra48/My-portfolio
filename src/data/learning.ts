import type { LearningEntry } from '../types';

export const learningSectionCopy = {
  kicker: 'Learning & Professional Development',
  heading: 'Academic study & hands-on exploration.',
  subtitle:
    'Undergraduate study in mathematics alongside practical AI and web application development.',
};

export const learningEntries: LearningEntry[] = [
  {
    id: 'mathematics-degree',
    category: 'Academic Study',
    title: 'BS Mathematics',
    providerOrContext: 'Bahauddin Zakariya University',
    statusLabel: '2023 – 2027',
    summary:
      'Developing structured analytical thinking, mathematical reasoning, and quantitative problem-solving skills.',
    isPlaceholder: false,
  },
  {
    id: 'applied-ai-development',
    category: 'Self-Directed Practice',
    title: 'Generative AI & Application Development',
    providerOrContext: 'Practical Projects & Rapid Prototyping',
    statusLabel: 'Ongoing',
    summary:
      'Exploring prompt engineering, machine learning fundamentals, Python data workflows, and React/TypeScript web applications.',
    isPlaceholder: false,
  },
];
