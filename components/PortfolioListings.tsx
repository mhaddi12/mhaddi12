import Image from "next/image";
import Link from "next/link";
import { caseStudies, employers } from "@/lib/portfolio";

export function EmploymentCards({ entries }: { entries: typeof employers }) {
  return (
    <ul className="pf-cards pf-employment-cards">
      {entries.map((role) => (
        <li key={role.slug}>
          <Link className="pf-tile" href={`/employment#${role.slug}`}>
            <span className="pf-company-art" aria-hidden="true">{role.name}</span>
            <span className="pf-tile-name">{role.name}</span>
            <span className="pf-tile-meta">{role.title} · {role.date}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ProjectCards({ entries }: { entries: typeof caseStudies }) {
  return (
    <ul className="pf-cards">
      {entries.map((project) => (
        <li key={project.slug}>
          <Link className="pf-tile pf-project-tile" href={`/projects/${project.slug}`}>
            <span className="pf-project-art">
              <Image src={project.image} alt="" width={800} height={500} />
            </span>
            <span className="pf-tile-name">{project.name}</span>
            <span className="pf-tile-meta">{project.tags.join(" · ")}</span>
            <span className="pf-tile-summary">{project.summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
