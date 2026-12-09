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
    tagline: 'A demo store checkout with promo rules, delivery slots and test-mode payments.',
    status: 'in-progress',
    tech: [
      'React',
      'TypeScript',
      'SCSS modules',
      'Storybook',
      'React Testing Library',
      'Playwright',
    ],
    problem:
      'Checkout is where small UX problems cost real money. This project is a clean, tested reference for a multi-step checkout built from reusable components.',
    approach: [
      'Cart, promo-code rules, address and delivery-slot steps, and an order summary, using mock product data.',
      'Payments in a gateway’s test mode, with test keys only.',
      'A small component library documented in Storybook.',
      'Unit tests with React Testing Library and an end-to-end test of the checkout path with Playwright.',
    ],
    learned: ['Coming soon — this project is being built.'],
  },
  {
    slug: 'job-fit',
    name: 'Job-fit helper',
    tagline: 'Paste a job description and a resume; an LLM shows matches, gaps and better bullets.',
    status: 'in-progress',
    tech: ['Next.js', 'TypeScript', 'Claude API', 'React Testing Library'],
    problem:
      'Tailoring a resume to each job is slow. This tool compares a resume with a job description and suggests rewrites grounded only in the resume itself.',
    approach: [
      'A Next.js server route calls the LLM, so the API key never reaches the browser.',
      'Structured JSON output rendered as matched skills, missing skills and suggested bullet rewrites.',
      'Input limits and per-IP rate limiting to keep usage safe.',
    ],
    learned: ['Coming soon — this project is being built.'],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
