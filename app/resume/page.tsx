import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/data";
import { caseStudies } from "@/lib/portfolio";
import { education, featuredProjects, professionalSummary, professionalTitle, skillGroups, workHistory } from "@/lib/resume";
import PrintButton from "./PrintButton";
import "@/components/resume-portfolio.css";

export const metadata: Metadata = {
  title: "Résumé",
  alternates: { canonical: "/resume" },
  description: "Résumé of Muhammad Haddi, Software Engineer at DD Teck Ltd in Lahore, Pakistan.",
};

export default function ResumePage() {
  return (
    <main className="cv-site cv-resume-page">
      <div className="cv-resume-toolbar">
        <Link href="/">← Portfolio</Link>
        <PrintButton />
      </div>
      <article className="cv-document" aria-labelledby="resume-name">
        <header className="cv-document-header">
          <h1 id="resume-name">{siteConfig.name}</h1>
          <p className="cv-document-role">{professionalTitle}</p>
          <p className="cv-document-links">
            <span>{siteConfig.location}</span>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a href={siteConfig.url}>haddidev.xyz</a>
            <a href={siteConfig.github}>GitHub</a>
            <a href={siteConfig.linkedin}>LinkedIn</a>
          </p>
          <p>{professionalSummary}</p>
        </header>

        <section aria-labelledby="resume-experience">
          <h2 id="resume-experience">Experience</h2>
          {workHistory.map((role, index) => (
            <div className="cv-document-entry" key={role.company}>
              <div className="cv-document-entry-title">
                <h3>{role.title}, {role.company.split(" · ")[0]}</h3>
                <span>{role.date}</span>
              </div>
              <ul>
                {role.bullets.slice(0, index < 2 ? 3 : 2).map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section aria-labelledby="resume-projects">
          <h2 id="resume-projects">Selected projects</h2>
          <ul className="cv-document-projects">
            {featuredProjects.map(({ num, name, summary }) => {
              const project = caseStudies.find((entry) => entry.num === num);
              return (
                <li key={num}>
                  <strong>{project ? <Link href={`/projects/${project.slug}`}>{name}</Link> : name}</strong>
                  {" · "}{summary}
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="resume-skills">
          <h2 id="resume-skills">Technical skills</h2>
          <dl className="cv-document-skills">
            {skillGroups.map(({ label, stack }) => (
              <div key={label}><dt>{label}</dt><dd>{stack}</dd></div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="resume-education">
          <h2 id="resume-education">Education</h2>
          <div className="cv-document-entry-title">
            <h3>{education.degree}, {education.university}</h3>
            <span>{education.dates}</span>
          </div>
        </section>
      </article>
    </main>
  );
}
