import { describe, expect, it } from 'vitest';
import { getPostBySlug, getPublishedPosts } from './blog-posts';

const expectedSlugs = [
  'how-much-does-a-website-cost-in-ghana',
  'web-design-in-ghana-what-actually-converts',
  'the-autech-story-building-around-the-facts-behind-a-parcel',
];
const allPosts = getPublishedPosts(new Date('2027-01-05T00:00:00Z'));

function countWords(markdown: string): number {
  const plainText = markdown.replace(/[#*_`]/g, ' ');
  return plainText.trim().split(/\s+/).filter(Boolean).length;
}

describe('Webara Studio editorial posts', () => {
  it('replaces the template entries with exactly the three commissioned posts', () => {
    expect(allPosts.map((post) => post.slug)).toEqual([...expectedSlugs].reverse());
    expect(allPosts.every((post) => post.author === 'Oswald Benjamin')).toBe(true);
    expect(allPosts.map((post) => post.title).join(' ')).not.toMatch(/Jane Doe|John Smith|Emily White|2024/);
  });

  it('keeps each article within the requested 600–900 word range', () => {
    for (const post of allPosts) {
      expect(countWords(post.content), post.slug).toBeGreaterThanOrEqual(600);
      expect(countWords(post.content), post.slug).toBeLessThanOrEqual(900);
    }
  });

  it('gates list entries and direct article routes at Ghana publication dates', () => {
    expect(getPublishedPosts(new Date('2026-12-21T23:59:59Z'))).toHaveLength(0);
    expect(getPublishedPosts(new Date('2026-12-22T00:00:00Z')).map((post) => post.slug)).toEqual([
      expectedSlugs[0],
    ]);
    expect(getPostBySlug(expectedSlugs[0], new Date('2026-12-21T23:59:59Z'))).toBeUndefined();
    expect(getPostBySlug(expectedSlugs[0], new Date('2026-12-22T00:00:00Z'))?.slug).toBe(expectedSlugs[0]);

    expect(getPublishedPosts(new Date('2026-12-28T23:59:59Z')).map((post) => post.slug)).toEqual([
      expectedSlugs[0],
    ]);
    expect(getPublishedPosts(new Date('2026-12-29T00:00:00Z')).map((post) => post.slug)).toEqual([
      expectedSlugs[1],
      expectedSlugs[0],
    ]);
    expect(getPostBySlug(expectedSlugs[1], new Date('2026-12-28T23:59:59Z'))).toBeUndefined();
    expect(getPostBySlug(expectedSlugs[1], new Date('2026-12-29T00:00:00Z'))?.slug).toBe(expectedSlugs[1]);

    expect(getPublishedPosts(new Date('2027-01-04T23:59:59Z')).map((post) => post.slug)).toEqual([
      expectedSlugs[1],
      expectedSlugs[0],
    ]);
    expect(getPublishedPosts(new Date('2027-01-05T00:00:00Z')).map((post) => post.slug)).toEqual([
      expectedSlugs[2],
      expectedSlugs[1],
      expectedSlugs[0],
    ]);
    expect(getPostBySlug(expectedSlugs[2], new Date('2027-01-04T23:59:59Z'))).toBeUndefined();
    expect(getPostBySlug(expectedSlugs[2], new Date('2027-01-05T00:00:00Z'))?.slug).toBe(expectedSlugs[2]);
  });

  it('gives each article one dedicated CTA and no extra inline links', () => {
    for (const post of allPosts) {
      expect(post.ctaLabel.trim()).not.toBe('');
      expect(post.ctaHref.trim()).not.toBe('');
      expect(post.content).not.toMatch(/\]\([^)]*\)/);
    }
  });
});
