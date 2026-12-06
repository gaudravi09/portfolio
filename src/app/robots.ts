import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/site';

// Needed for the static export: written to a file at build time.
export const dynamic = 'force-static';

// Served as /robots.txt: every crawler may read the whole site.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: siteUrl + '/sitemap.xml'
  };
}
