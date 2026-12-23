import type { Metadata } from 'next';

import { connectDB } from '@/lib/mongodb';
import { Post } from '@/models/Post';

import { Frame, Contact, PageIntro, ArticleList } from '@/components/redesign/PortfolioUI';
import { editedArticle } from '@/lib/article-edits';

import { siteConfig } from '@/lib/data';
import { jsonLdScript, personId, websiteId } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const blogTitle = 'Engineering Notes';
const blogDescription =
  'Practical notes on software engineering, Flutter architecture, design patterns, and large language models by Muhammad Haddi.';

export const metadata: Metadata = {
  title: blogTitle,
  description: blogDescription,
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: `${blogTitle} | ${siteConfig.name}`,
    description: blogDescription,
    url: '/blog',
    type: 'website',
  },
};

export default async function BlogPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${siteConfig.url}/blog#blog`,
        name: blogTitle,
        description: blogDescription,
        url: `${siteConfig.url}/blog`,
        inLanguage: 'en',
        publisher: { '@id': personId },
        isPartOf: { '@id': websiteId },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteConfig.url}/blog` },
        ],
      },
    ],
  };

  await connectDB();
  const posts = await Post.find({ published: true })
    .select('title slug excerpt tags publishedAt views updatedAt')
    .sort({ publishedAt: -1 })
    .lean();

  return (
    <Frame current="/blog">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: jsonLdScript(jsonLd)}} />
      <main id="main" tabIndex={-1} className="container section page-section">
        <PageIntro title="Notes from the work." description="Practical ideas about building software, and things I’m learning along the way." />
        {posts.length === 0 ? <p>No articles yet. Check back soon.</p> : <ArticleList level={2} posts={posts.map(post => {
          const article = editedArticle(post);
          return {slug: article.slug, title: article.title, excerpt: article.excerpt, tags: article.tags, publishedAt: article.publishedAt.toISOString(), views: article.views};
        })} />}
      </main>
      <Contact />
    </Frame>
  );
}
