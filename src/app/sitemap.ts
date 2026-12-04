import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/site';

// Served as /sitemap.xml. The site is one page.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, changeFrequency: 'monthly', priority: 1 }];
}
