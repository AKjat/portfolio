import { brands } from '@/content/brands';

// WCAG 2.x relative luminance and contrast ratio.
function luminance(hex: string) {
  const value = hex.replace('#', '');
  const channels = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe('brands', () => {
  it('has three brands with unique ids', () => {
    const ids = brands.map((b) => b.id);
    expect(ids).toHaveLength(3);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('gives every product a unique id within its brand', () => {
    for (const brand of brands) {
      const ids = brand.products.map((p) => p.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('uses six-digit hex colours', () => {
    for (const brand of brands) {
      for (const colour of Object.values(brand.colors)) {
        expect(colour).toMatch(/^#[0-9a-f]{6}$/i);
      }
    }
  });

  it.each(brands.map((b) => [b.name, b] as const))(
    '%s meets WCAG AA (4.5:1) for text and buttons',
    (_name, brand) => {
      expect(contrast(brand.colors.text, brand.colors.surface)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(brand.colors.onPrimary, brand.colors.primary)).toBeGreaterThanOrEqual(4.5);
    },
  );
});
