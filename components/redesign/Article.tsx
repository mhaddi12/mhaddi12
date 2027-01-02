import Link from "next/link";
import { headingId } from "@/lib/headings";
import BlogContent from "@/components/blog/BlogContent";
import FloatingBlogAd from "@/components/blog/FloatingBlogAd";
import { Frame, Icon, Portrait } from "./PortfolioUI";

interface Article {
  title: string;
  excerpt: string;
  tags: string[];
  content: string;
  published: string;
  date: string;
  modified?: string;
  views?: number;
}

export default function Article({ post }: { post: Article }) {
  const headings = [...post.content.matchAll(/^##\s+(.+)$/gm)].map(
    (match) => match[1],
  );
  return (
    <Frame current="/blog">
      <main id="main" tabIndex={-1} className="container article-page">
        <Link className="back-link" href="/blog">
          <Icon name="back" size={17} /> All writing
        </Link>
        <header className="article-header">
          <span className="article-meta">{post.tags.join(" / ")}</span>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="author-line">
            <Portrait small />
            <span>
              Muhammad Haddi{" "}
              <small>
                Published <time dateTime={post.published}>{post.date}</time>
                {post.modified && (
                  <>
                    {" "}
                    · Edited{" "}
                    <time dateTime={post.modified}>
                      {new Date(post.modified).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        timeZone: "UTC",
                      })}
                    </time>
                  </>
                )}{" "}
                {post.views !== undefined && <>· {post.views} views</>}
              </small>
            </span>
          </div>
        </header>
        <div className="article-layout">
          <article className="prose">
            <BlogContent content={post.content} />
          </article>
          {headings.length > 0 && (
            <aside className="article-toc">
              <h2>In this article</h2>
              <nav aria-label="Article contents">
                {headings.map((heading, index) => (
                  <a
                    href={`#${headingId(heading)}`}
                    key={`${heading}-${index}`}
                  >
                    {heading}
                  </a>
                ))}
              </nav>
              <Link className="text-link" href="/about">
                About the author <Icon name="external" size={15} />
              </Link>
            </aside>
          )}
        </div>
        <div className="article-end">
          <Link className="text-link" href="/blog">
            <Icon name="back" size={17} /> More writing
          </Link>
          <Link className="text-link" href="/#contact">
            Discuss a project <Icon name="mail" size={18} />
          </Link>
        </div>
        <FloatingBlogAd />
      </main>
    </Frame>
  );
}
