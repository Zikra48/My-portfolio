import type { SkillGroup } from '../types';

export const skillsSectionCopy = {
  kicker: 'Technical Skills',
  heading: 'Languages, frameworks & tools I build with.',
  subtitle:
    'Organized across programming, web development, machine learning, data analytics, and modern developer tooling.',
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    description: 'Core languages for analytical scripting, logic, and application development.',
    items: ['Python', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'web-development',
    category: 'Web Development',
    description: 'Accessible, responsive interfaces built with component architecture.',
    items: ['HTML', 'CSS', 'React', 'Tailwind CSS'],
  },
  {
    id: 'ai-ml',
    category: 'AI & Machine Learning',
    description: 'Applied machine learning concepts and generative AI workflows.',
    items: [
      'Machine Learning fundamentals',
      'Generative AI',
      'Prompt Engineering',
      'AI application development',
    ],
  },
  {
    id: 'data-analytics',
    category: 'Data Analytics',
    description: 'Quantitative exploration, tabular modeling, and clear visual insights.',
    items: ['Excel', 'Python data analysis and visualization'],
  },
  {
    id: 'tools',
    category: 'Tools',
    description: 'Version control, prototyping platforms, and backend-as-a-service tools.',
    items: ['Git', 'GitHub', 'Google AI Studio', 'Supabase', 'Streamlit'],
  },
];
