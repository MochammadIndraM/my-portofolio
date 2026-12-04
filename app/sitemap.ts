import type { MetadataRoute } from 'next';
import { projects } from '@/content/projects';
import { siteUrl } from '@/lib/site';

/** Content date (static: Cache Components disallows new Date() during prerender). */
const UPDATED = '2026-12-03';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 1 },
    ...projects.map((p) => ({
      url: `${siteUrl}/work/${p.slug}`,
      lastModified: UPDATED,
      changeFrequency: 'yearly' as const,
      priority: 0.8,
    })),
  ];
}
