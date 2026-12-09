export type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
};

// Keep this at the same high level as the resume: no client names, internal details or code.
export const experience: Experience[] = [
  {
    role: 'Lead Frontend Developer',
    company: 'FUDR',
    period: 'Feb 2023 – Present',
    summary: 'White-label ordering, loyalty and payments platform for restaurant brands.',
    highlights: [
      'Lead development of the customer ordering web app in React and Redux, and the React Native (Expo) apps built from the same platform.',
      'Built cart, checkout and payment-gateway flows, plus loyalty, referral and wallet features.',
      'Improved web performance and session reliability, and turned designs into responsive, cross-browser interfaces.',
      'Mentor junior developers, scope features, review code, triage production support, and use AI tools such as Cursor and Claude Code daily.',
    ],
  },
  {
    role: 'Full-Stack Developer',
    company: 'Shree Ram Granito',
    period: 'Mar 2021 – Jan 2023',
    summary: 'Internal tools and a product catalogue for a natural-stone business.',
    highlights: [
      'Built a React Native CRM for lead management and stock tracking, with WhatsApp Business API messaging.',
      'Developed REST APIs in Django REST Framework, with Node.js services on MongoDB.',
      'Created a catalogue web app in React and Material UI with live inventory filtering.',
    ],
  },
];
