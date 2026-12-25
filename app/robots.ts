import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/data';
import { isProductionIndexable } from '@/lib/seo';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  if (!isProductionIndexable()) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: [`${siteConfig.url}/sitemap.xml`, `${siteConfig.url}/sitemap.txt`],
  };
}
