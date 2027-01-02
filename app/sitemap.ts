import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/data';
import data from '@/lib/redesign-data.json';
import { connectDB } from '@/lib/mongodb';
import { Post } from '@/models/Post';
import { editorialDate, featuredWriting } from '@/lib/article-edits';
import { repositoryPosts } from '@/lib/published-posts';
import { isProductionIndexable } from '@/lib/seo';

export const revalidate = 3600;

const singletonExamplesFixed = new Date('2026-12-16');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!isProductionIndexable()) return [];
  const baseUrl = new URL(siteConfig.url);
  const siteUpdated = new Date(siteConfig.updated);
  const privacyUpdated = new Date(siteConfig.privacyUpdated);

  const postDates = new Map<string, Date | undefined>(
    repositoryPosts.map(({ slug, publishedAt, updatedAt }) => [slug, updatedAt ?? publishedAt]),
  );
  try {
    await connectDB();
    const posts = await Post.find({ published: true })
      .select('slug publishedAt updatedAt -_id')
      .sort({ publishedAt: -1 })
      .maxTimeMS(2000)
      .lean();
    for (const { slug, publishedAt, updatedAt } of posts) {
      if (!slug || slug === '.' || slug === '..' || postDates.has(slug)) continue;
      const contentDate = updatedAt ?? publishedAt;
      const date = contentDate && new Date(contentDate);
      postDates.set(slug, date && Number.isFinite(date.getTime()) ? date : undefined);
    }
  } catch (error) {
    console.warn('Could not load published posts for the sitemap:', error instanceof Error ? error.name : 'Unknown error');
  }

  const latestPost = [...postDates.values()].reduce<Date | null>((latest, date) => {
    return date && (!latest || date > latest) ? date : latest;
  }, null);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl.href,
      lastModified: siteUpdated,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: new URL('/resume', baseUrl).href,
      lastModified: siteUpdated,
    },
    {
      url: new URL('/blog', baseUrl).href,
      lastModified: latestPost && latestPost > siteUpdated ? latestPost : siteUpdated,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: new URL('/privacy-policy', baseUrl).href,
      lastModified: privacyUpdated,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const postRoutes: MetadataRoute.Sitemap = [...postDates].map(([slug, publishedAt]) => {
    const lastModified = featuredWriting.some(article => article.slug === slug) && (!publishedAt || publishedAt < new Date(editorialDate))
      ? new Date(editorialDate)
      : slug === 'singleton-explained-in-simple-words'
      && (!publishedAt || publishedAt < singletonExamplesFixed)
      ? singletonExamplesFixed
      : publishedAt;
    return {
      url: new URL(`/blog/${encodeURIComponent(slug)}`, baseUrl).href,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    };
  });

  const portfolioRoutes = ['/employment', '/projects', '/about', ...data.projects.map(({ slug }) => `/projects/${slug}`)]
    .map((path) => ({ url: new URL(path, baseUrl).href, lastModified: siteUpdated }));

  return [...staticRoutes, ...portfolioRoutes, ...postRoutes];
}
