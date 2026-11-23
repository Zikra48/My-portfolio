import type { ProjectItem } from '../types';

export const projectsSectionCopy = {
  kicker: 'Featured Projects',
  heading: 'Selected applications & explorations.',
  subtitle:
    'Practical builds spanning AI-assisted learning and interactive decision support.',
};

export const projectsList: ProjectItem[] = [
  {
    id: 'examsphere-ai',
    title: 'ExamSphere AI',
    description:
      'AI-powered exam generation platform. Work includes frontend development, authentication, user profiles, database integration and exam management.',
    tags: ['Frontend Development', 'Authentication', 'Database Integration'],
    status: 'In Development',
    visualKind: 'examsphere',
    githubUrl: null,
    liveDemoUrl: 'https://examsphere-ai-theta.vercel.app/',
  },
  {
    id: 'ai-quiz-generator',
    title: 'AI Quiz Generator',
    description:
      'Generates quizzes using AI with configurable questions and difficulty levels.',
    tags: ['Python', 'Groq', 'Gradio'],
    status: null,
    visualKind: 'quiz-generator',
    githubUrl: null,
    liveDemoUrl: 'https://ai-quiz-generator-c1k3-pi.vercel.app/',
  },
  {
    id: 'decisionverse',
    title: 'DecisionVerse',
    description: 'Interactive decision-support application.',
    tags: ['React', 'TypeScript'],
    status: null,
    visualKind: 'decisionverse',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'studyflow-ai',
    title: 'StudyFlow AI',
    description:
      'AI-based study planning application built with Google AI Studio and web technologies.',
    tags: ['Google AI Studio', 'Web Technologies'],
    status: null,
    visualKind: 'studyflow',
    githubUrl: null,
    liveDemoUrl: 'https://zikra48.github.io/StudyFlow/docs/',
  },
];
