// Fictional brands for the Playground's white-label demo. Every difference
// between storefronts lives here as data; the component only reads it.

export type BrandLayout = 'grid' | 'list';

export type BrandProduct = {
  id: string;
  name: string;
  price: number;
  /** Out of 5. Only shown when the brand's `showRatings` flag is on. */
  rating: number;
};

export type BrandConfig = {
  id: string;
  name: string;
  /** Short text used as the logo mark. */
  mark: string;
  colors: {
    primary: string;
    onPrimary: string;
    surface: string;
    text: string;
    accent: string;
  };
  /** A system font stack, so the demo loads no web fonts. */
  font: string;
  /** Corner radius in px. */
  radius: number;
  layout: BrandLayout;
  copy: {
    tagline: string;
    ctaLabel: string;
    currency: string;
  };
  flags: {
    showRatings: boolean;
    freeShippingBanner: boolean;
  };
  products: BrandProduct[];
};

const serif = "Charter, 'Bitstream Charter', 'Sitka Text', Cambria, Georgia, serif";
const roundedSans =
  "ui-rounded, 'Hiragino Maru Gothic ProN', Quicksand, Comfortaa, Manjari, 'Arial Rounded MT', 'Arial Rounded MT Bold', Calibri, source-sans-pro, sans-serif";
const geometric = "Avenir, Montserrat, Corbel, 'URW Gothic', source-sans-pro, sans-serif";

export const brands: BrandConfig[] = [
  {
    id: 'kettle-and-crumb',
    name: 'Kettle & Crumb',
    mark: 'K&C',
    colors: {
      primary: '#8a3b12',
      onPrimary: '#ffffff',
      surface: '#fdf6ec',
      text: '#3b2414',
      accent: '#e0a04a',
    },
    font: serif,
    radius: 6,
    layout: 'grid',
    copy: {
      tagline: 'Slow-proved loaves, baked before sunrise.',
      ctaLabel: 'Browse the bakes',
      currency: '£',
    },
    flags: { showRatings: false, freeShippingBanner: true },
    products: [
      { id: 'sourdough', name: 'Country sourdough', price: 5.5, rating: 4.9 },
      { id: 'croissant', name: 'Butter croissant', price: 2.8, rating: 4.7 },
      { id: 'cardamom-bun', name: 'Cardamom bun', price: 3.2, rating: 4.8 },
    ],
  },
  {
    id: 'voltline',
    name: 'Voltline',
    mark: 'V',
    colors: {
      primary: '#2de2e6',
      onPrimary: '#0b1020',
      surface: '#0b1020',
      text: '#e6edf7',
      accent: '#ffd23f',
    },
    font: geometric,
    radius: 2,
    layout: 'list',
    copy: {
      tagline: 'Gear that keeps up with you.',
      ctaLabel: 'Shop new arrivals',
      currency: '$',
    },
    flags: { showRatings: true, freeShippingBanner: true },
    products: [
      { id: 'earbuds', name: 'Wireless earbuds', price: 79, rating: 4.5 },
      { id: 'power-bank', name: '20,000 mAh power bank', price: 45, rating: 4.6 },
      { id: 'smart-plug', name: 'Smart plug, 2-pack', price: 29, rating: 4.2 },
    ],
  },
  {
    id: 'fernwood',
    name: 'Fernwood',
    mark: 'F',
    colors: {
      primary: '#2f5d3a',
      onPrimary: '#ffffff',
      surface: '#f2f6ef',
      text: '#1d2b1f',
      accent: '#9cc489',
    },
    font: roundedSans,
    radius: 18,
    layout: 'grid',
    copy: {
      tagline: 'Houseplants, potted and happy.',
      ctaLabel: 'Find your plant',
      currency: '€',
    },
    flags: { showRatings: true, freeShippingBanner: false },
    products: [
      { id: 'monstera', name: 'Monstera deliciosa', price: 34, rating: 4.8 },
      { id: 'pothos', name: 'Golden pothos', price: 14, rating: 4.9 },
      { id: 'snake-plant', name: 'Snake plant', price: 22, rating: 4.7 },
    ],
  },
];
