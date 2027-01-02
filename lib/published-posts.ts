import gitPosts from './repository-posts.json';
import { connectDB } from '@/lib/mongodb';
import { Post } from '@/models/Post';

interface PublishedPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  publishedAt: Date;
  updatedAt?: Date;
  coverImage?: string;
  views?: number;
}

export const repositoryPosts: PublishedPost[] = gitPosts.map(post => ({
  ...post,
  publishedAt: new Date(post.publishedAt),
}));

export function findRepositoryPost(slug: string) {
  return repositoryPosts.find(post => post.slug === slug);
}

export async function listPublishedPosts() {
  const articles = new Map<string, Omit<PublishedPost, 'content'>>();
  try {
    await connectDB();
    const posts = await Post.find({ published: true })
      .select('title slug excerpt tags coverImage publishedAt views updatedAt')
      .sort({ publishedAt: -1 })
      .lean();
    for (const post of posts) {
      if (!articles.has(post.slug)) articles.set(post.slug, post);
    }
  } catch (error) {
    console.warn('Could not load database posts:', error instanceof Error ? error.name : 'Unknown error');
  }
  for (const { slug, title, excerpt, tags, coverImage, publishedAt, updatedAt } of repositoryPosts) {
    articles.set(slug, { slug, title, excerpt, tags, coverImage, publishedAt, updatedAt });
  }
  return [...articles.values()].sort((a, b) => +b.publishedAt - +a.publishedAt);
}

export async function findPublishedPost(slug: string, countView = false): Promise<PublishedPost | null> {
  const article = findRepositoryPost(slug);
  if (article) return article;

  await connectDB();
  const query = { slug, published: true };
  return countView
    ? Post.findOneAndUpdate(query, { $inc: { views: 1 } }, { returnDocument: 'after', timestamps: false }).lean()
    : Post.findOne(query).lean();
}
