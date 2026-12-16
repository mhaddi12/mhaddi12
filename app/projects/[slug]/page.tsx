import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PortfolioFrame from "@/components/PortfolioFrame";
import { caseStudies } from "@/lib/portfolio";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies.find((entry) => entry.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = caseStudies.find((entry) => entry.slug === slug);
  if (!project) notFound();
  const relatedProjects = caseStudies
    .filter((entry) => entry.slug !== slug && entry.tags.some((tag) => project.tags.includes(tag)))
    .slice(0, 3);

  return (
    <PortfolioFrame current="/projects">
      <article className="pf-wrap pf-page pf-case">
        <Link className="pf-index-link" href="/projects">← All projects</Link>
        <header className="pf-page-heading">
          <h1>{project.name}</h1>
          <p>{project.summary}</p>
          <ul className="pf-tags" aria-label="Technologies">
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </header>
        <figure className="pf-case-image" data-image-kind={project.imageKind}>
          <Image src={project.image} alt={project.imageKind === "logo" ? "DD Teck logo" : `Illustrated interface for ${project.name}`} width={800} height={500} priority />
          {project.imageKind !== "logo" && <figcaption>Interface illustration</figcaption>}
        </figure>
        <div className="pf-case-details">
          <section><h2>Challenge</h2><p>{project.challenge}</p></section>
          <section><h2>Approach</h2><p>{project.solution}</p></section>
          <section><h2>Outcome</h2><p>{project.impact}</p></section>
        </div>
        {relatedProjects.length > 0 && (
          <nav className="pf-section" aria-labelledby="related-projects">
            <h2 id="related-projects">Related projects</h2>
            <ul>
              {relatedProjects.map((entry) => (
                <li key={entry.slug}>
                  <Link className="pf-index-link" href={`/projects/${entry.slug}`}>{entry.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>
    </PortfolioFrame>
  );
}
