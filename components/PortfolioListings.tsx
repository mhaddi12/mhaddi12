import Image from "next/image";
import Link from "next/link";
import { caseStudies, employers } from "@/lib/portfolio";

export function EmployerLogo({ role }: { role: (typeof employers)[number] }) {
  return (
    <span className="pf-company-art" data-employer={role.slug} aria-hidden="true">
      {role.logo ? (
        <span className="pf-company-logo">
          <Image src={role.logo} alt="" fill sizes="(max-width: 620px) 158px, 200px" />
        </span>
      ) : role.name}
    </span>
  );
}

export function EmploymentCards({ entries }: { entries: typeof employers }) {
  return (
    <ul className="pf-cards pf-employment-cards">
      {entries.map((role) => (
        <li key={role.slug}>
          <Link className="pf-tile" href={`/employment#${role.slug}`}>
            <EmployerLogo role={role} />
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
            <span className="pf-project-art" data-image-kind={project.imageKind}>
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
