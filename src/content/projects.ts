export type ProjectStatus = 'live' | 'in-progress';

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  tech: string[];
  problem: string;
  approach: string[];
  learned: string[];
  repo?: string;
  demo?: string;
};

// Every project here is original, personal work built with public tools and mock data.
export const projects: Project[] = [
  {
    slug: 'portfolio',
    name: 'This portfolio',
    tagline: 'A fast, accessible personal site built with Next.js, TypeScript and SCSS.',
    status: 'live',
    tech: [
      'Next.js',
      'TypeScript',
      'SCSS modules',
      'Jest',
      'React Testing Library',
      'GitHub Actions',
    ],
    problem:
      'I needed one place to show my work publicly, and a codebase that itself demonstrates how I build: typed, tested, accessible and quick to load.',
    approach: [
      'Next.js App Router with statically generated pages, so every page is pre-rendered HTML.',
      'All content lives in typed data files, so updating the site means editing data, not markup.',
      'SCSS modules with CSS variables for light and dark themes, with no flash of the wrong theme on load.',
      'React Testing Library tests for the key components, and CI that runs lint, type checks, tests and a production build on every push.',
    ],
    learned: [
      'How the App Router splits server and client components, and keeping client JavaScript to a minimum.',
      'Generating Open Graph images, a sitemap and metadata from the same content as the pages.',
    ],
    repo: 'https://github.com/AKjat/portfolio',
  },
  {
    slug: 'checkout-kit',
    name: 'Checkout Kit',
    tagline:
      'A demo store checkout with promo rules, delivery slots and Razorpay test-mode payments.',
    status: 'live',
    tech: [
      'React',
      'TypeScript',
      'SCSS modules',
      'Storybook',
      'React Testing Library',
      'Playwright',
      'Razorpay (test mode)',
    ],
    problem:
      'Checkout is where small UX problems cost real money. This project is a clean, tested reference for a multi-step checkout built from reusable components, for a fictional store with mock products.',
    approach: [
      'A five-step flow: cart, promo codes, delivery address and time slot, order review and payment, with a clickable progress stepper and a sticky order summary.',
      'All money is integer paise, computed by pure, tested functions for line totals, discounts, delivery fees and slot surcharges.',
      'Promo rules for percentage (with a cap), flat, minimum-order, buy-one-get-one and expiry; a code that stops qualifying after a cart change is dropped.',
      'Razorpay in test mode: the server prices the cart and creates the order, then verifies the payment signature, so the browser’s amount is never trusted.',
      'A small component library in Storybook, Jest + React Testing Library unit tests, and Playwright end-to-end tests on desktop and mobile viewports.',
    ],
    learned: [
      'Keeping money maths in pure functions makes the hard cases (caps, expiry, surcharges) easy to test.',
      'Designing for failure: validation summaries, focus on the first invalid field, and recoverable payment errors.',
      'Keeping a payment secret on the server only, with serverless functions that run the same locally and on Vercel.',
    ],
    repo: 'https://github.com/AKjat/checkout-kit',
    demo: 'https://akshit-checkout-kit.vercel.app',
  },
  {
    slug: 'job-fit',
    name: 'Job-fit helper',
    tagline:
      'Paste a job description and a resume to see matched skills, gaps and the best-fitting bullets, with an in-browser AI match.',
    status: 'live',
    tech: ['Next.js', 'TypeScript', 'Transformers.js', 'Web Workers', 'React Testing Library'],
    problem:
      'Tailoring a resume to each job is slow. This tool compares a resume with a job description and shows what is already covered, what is missing, and which bullets fit best, without uploading anyone’s text.',
    approach: [
      'A skill dictionary with aliases and whole-word, longest-first matching, plus required vs nice-to-have detection from the job’s headings and a weighted score.',
      'An optional AI meaning match runs a small open-source embedding model in the browser, inside a Web Worker, so the page stays responsive.',
      'No server and no API key: the visitor’s text never leaves their device.',
      'Accessible results with live regions, a meter for the score and focus moved to the results, tested with Jest and React Testing Library.',
    ],
    learned: [
      'Running machine-learning models in the browser, and keeping heavy work off the main thread.',
      'When rules are enough and when meaning-based matching adds value.',
    ],
    repo: 'https://github.com/AKjat/job-fit',
    demo: 'https://akshit-job-fit.vercel.app',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
