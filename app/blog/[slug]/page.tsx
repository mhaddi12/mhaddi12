import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { connectDB } from '@/lib/mongodb';
import { Post } from '@/models/Post';
import Article from '@/components/redesign/Article';
import { editedArticle } from '@/lib/article-edits';
import { siteConfig } from '@/lib/data';
import { jsonLdScript, personId } from '@/lib/seo';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  await connectDB();
  const storedPost = await Post.findOne({ slug, published: true }).lean();
  const post = storedPost ? editedArticle(storedPost) : null;
  if (!post) return { title: 'Not found', robots: { index: false, follow: false } };

  const published = post.publishedAt.toISOString();
  const seoTitles: Record<string, string> = {
    'flutter-clean-architecture': 'Scalable Flutter Apps with Clean Architecture',
    'what-is-an-llm-explained-with-examples': 'What Is an LLM? Simple Explanation and Examples',
  };
  const seoTitle = post.editorialModified ? post.title : seoTitles[slug] ?? post.title;

  return {
    title: { absolute: seoTitle },
    description: post.excerpt,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: seoTitle,
      description: post.excerpt,
      url: `/blog/${slug}`,
      type: 'article',
      publishedTime: published,
      modifiedTime: post.editorialModified ?? post.updatedAt?.toISOString() ?? published,
      tags: post.tags,
      ...(post.coverImage ? { images: [{ url: post.coverImage }] } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  await connectDB();

  const storedPost = await Post.findOneAndUpdate(
    { slug, published: true },
    { $inc: { views: 1 } },
    { returnDocument: 'after', timestamps: false },
  ).lean();

  if (!storedPost) notFound();
  const post = editedArticle(storedPost);

  const published = new Date(post.publishedAt).toISOString();
  const date = new Date(post.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
  const pageUrl = `${siteConfig.url}/blog/${slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        datePublished: published,
        dateModified: post.editorialModified ?? post.updatedAt?.toISOString() ?? published,
        author: { '@type': 'Person', '@id': personId, name: siteConfig.name, url: `${siteConfig.url}/about` },
        publisher: { '@id': personId },
        mainEntityOfPage: pageUrl,
        url: pageUrl,
        inLanguage: 'en',
        ...(post.coverImage ? { image: [post.coverImage] } : {}),
        keywords: post.tags.join(', '),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteConfig.url}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: pageUrl },
        ],
      },
    ],
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
    <Article post={{title: post.title, excerpt: post.excerpt, tags: post.tags, content: post.content, published, date, modified: post.editorialModified, views: post.views}} />
  </>;
}
