export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://akshitchoudhary.vercel.app';

export const profile = {
  name: 'Akshit Choudhary',
  role: 'Full-Stack Developer',
  stack: 'React · Next.js · TypeScript · Node.js · Python & Django · React Native · AI',
  location: 'Ajmer, Rajasthan, India',
  intro:
    'I build complete products across web, mobile and backend, from React interfaces and checkout flows to APIs and AI-powered features.',
  about: [
    'I have spent 5+ years building production web, mobile and backend systems. I started as a full-stack developer building React Native apps with Django and Node.js APIs. Today I lead frontend development on a white-label ordering, loyalty and payments platform, where one React and React Native codebase powers branded websites and apps for many restaurant brands.',
    'I care about interfaces that feel quick and never lose a user mid-flow: performance, careful state management, and checkout experiences that just work. I also enjoy the team side of engineering — reviewing code, unblocking junior developers, and bringing AI-assisted development into everyday work.',
    'Frontend, backend or AI, I pick the right tool for the problem: React and Next.js on the web, React Native on mobile, Node.js and Python with Django on the server, and modern AI models wherever they make a product smarter.',
  ],
  email: 'ac26667@gmail.com',
  links: {
    github: 'https://github.com/AKjat',
    linkedin: 'https://linkedin.com/in/akshitchoudhary4/',
    resume: '/Akshit_Choudhary_Resume.pdf',
  },
} as const;
