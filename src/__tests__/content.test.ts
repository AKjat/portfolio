import { brands } from '@/content/brands';
import { experience } from '@/content/experience';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { skills } from '@/content/skills';

// Guards against leaking employer-internal details onto the public site.
const allText = JSON.stringify({ brands, experience, profile, projects, skills });

describe('site content', () => {
  it('has no internal ticket IDs or work email', () => {
    expect(allText).not.toMatch(/FUDR-\d+/i);
    expect(allText).not.toMatch(/@fudr\.in/i);
  });

  it('keeps the Playground demo brands generic', () => {
    const brandText = JSON.stringify(brands);
    expect(brandText).not.toMatch(new RegExp(profile.name, 'i'));
    for (const job of experience) {
      expect(brandText.toLowerCase()).not.toContain(job.company.toLowerCase());
    }
  });

  it('gives every project a unique slug', () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
