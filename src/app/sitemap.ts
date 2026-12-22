import type { MetadataRoute } from 'next';
import { getPublishedPosts } from '@/lib/blog-posts';

const BASE_URL = 'https://www.webarastudio.com';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: string[] = [
    '',
    '/blog',
    '/services',
    '/case-studies',
    '/case-studies/autech-oome-minerals',
    '/pricing',
    '/privacy-policy',
    '/terms-of-service',
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority:
      route === ''
        ? 1.0
        : route === '/blog'
          ? 0.8
          : route === '/privacy-policy' || route === '/terms-of-service'
            ? 0.3
            : 0.6,
  }));

  const blogEntries = getPublishedPosts().map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.date}T00:00:00.000Z`),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries];
}
