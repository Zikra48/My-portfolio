import type { ContactContent } from '../types';

export const contactContent: ContactContent = {
  kicker: 'Get In Touch',
  heading: "Let's connect on data, AI & software projects.",
  description:
    'Open to collaborating on practical applications, exploring data analytics and machine learning ideas, or discussing software engineering.',
  channels: [
    {
      id: 'github',
      label: 'GitHub',
      displayValue: 'github.com/Zikra48',
      href: 'https://github.com/Zikra48',
      isExternal: true,
    },
    {
      id: 'portfolio',
      label: 'Portfolio',
      displayValue: 'zikra48.github.io/My-portfolio',
      href: 'https://zikra48.github.io/My-portfolio/',
      isExternal: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      displayValue: 'Zikra Haroon',
      href: 'https://www.linkedin.com/in/zikra-haroon-a5ab5b2b7/',
      isExternal: true,
    },
    {
      id: 'email',
      label: 'Email',
      displayValue: 'zikraharoon248@gmail.com',
      href: 'mailto:zikraharoon248@gmail.com',
      isExternal: false,
    },
  ],
};
