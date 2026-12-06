import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/site';

// Needed for the static export: written to a file at build time.
export const dynamic = 'force-static';

// Served as /sitemap.xml. The site is one page.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, changeFrequency: 'monthly', priority: 1 }];
}
