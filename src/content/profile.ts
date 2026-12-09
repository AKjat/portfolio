export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://akshitchoudhary.vercel.app';

export const profile = {
  name: 'Akshit Choudhary',
  role: 'Lead Frontend Developer',
  stack: 'React · Next.js · TypeScript · React Native',
  location: 'Ajmer, Rajasthan, India',
  intro:
    'I build fast, reliable web and mobile products with React — from checkout and payment flows to the tooling that helps a team ship them.',
  about: [
    'I have spent 5+ years building production web and mobile apps. Today I lead frontend development on a white-label ordering, loyalty and payments platform, where one React and React Native codebase powers branded websites and apps for many restaurant brands.',
    'I care about interfaces that feel quick and never lose a user mid-flow: performance, careful state management, and checkout experiences that just work. I also enjoy the team side of engineering — reviewing code, unblocking junior developers, and bringing AI-assisted development into everyday work.',
  ],
  email: 'ac26667@gmail.com',
  links: {
    github: 'https://github.com/AKjat',
    linkedin: 'https://linkedin.com/in/akshitchoudhary4/',
    resume: '/Akshit_Choudhary_Resume.pdf',
  },
} as const;
