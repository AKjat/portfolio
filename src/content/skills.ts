export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: 'Frontend',
    items: [
      'React.js (hooks, context)',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3 / SCSS',
      'Material UI',
      'Responsive design',
    ],
  },
  { label: 'State & data', items: ['Redux', 'Context API', 'REST APIs', 'async/await', 'Axios'] },
  {
    label: 'Testing & delivery',
    items: [
      'Jest',
      'React Testing Library',
      'Playwright',
      'Storybook',
      'Git',
      'GitHub Actions CI/CD',
      'Webpack',
      'Babel',
      'Docker',
    ],
  },
  { label: 'Mobile', items: ['React Native', 'Expo', 'EAS Build & Update', 'Push notifications'] },
  {
    label: 'Backend',
    items: [
      'Node.js',
      'Express',
      'Python',
      'Django',
      'Django REST Framework',
      'REST API design',
      'MongoDB',
      'Firebase',
    ],
  },
  {
    label: 'AI',
    items: [
      'Transformers.js (in-browser ML)',
      'Embeddings & semantic matching',
      'Cursor',
      'Claude Code',
    ],
  },
];
