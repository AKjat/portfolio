import { experience } from '@/content/experience';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { skills } from '@/content/skills';

// Guards against leaking employer-internal details onto the public site.
const allText = JSON.stringify({ experience, profile, projects, skills });

describe('site content', () => {
  it('has no internal ticket IDs or work email', () => {
    expect(allText).not.toMatch(/FUDR-\d+/i);
    expect(allText).not.toMatch(/@fudr\.in/i);
  });

  it('gives every project a unique slug', () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
