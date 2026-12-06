import Image from "next/image";
import Link from "next/link";
import { projects, siteConfig } from "@/lib/data";
import { education, featuredProjects, professionalSummary, professionalTitle, skillGroups, workHistory } from "@/lib/resume";
import "./resume-portfolio.css";

export default function PortfolioHome() {
  return (
    <div className="cv-site" id="top">
      <a className="cv-skip" href="#main">Skip to content</a>
      <header className="cv-nav cv-wrap">
        <a className="cv-brand" href="#top">
          <span aria-hidden="true">MH</span> HaddiDev
        </a>
        <nav aria-label="Main navigation">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <Link className="cv-button cv-button-outline" href="/resume">Résumé</Link>
      </header>

      <main id="main" className="cv-wrap">
        <section className="cv-intro" id="about" aria-labelledby="cv-title">
          <div className="cv-intro-copy">
            <p className="cv-eyebrow">{professionalTitle}</p>
            <h1 id="cv-title">{siteConfig.name}</h1>
            <p className="cv-summary">{professionalSummary}</p>
            <div className="cv-actions">
              <Link className="cv-button cv-button-primary" href="/resume">View résumé</Link>
              <a className="cv-button cv-button-outline" href="#projects">See selected work</a>
            </div>
          </div>
          <div className="cv-profile">
            <Image src={siteConfig.image} alt={siteConfig.imageAlt} width={272} height={272} sizes="(max-width: 640px) 112px, 144px" priority />
            <div>
              <p className="cv-profile-location">{siteConfig.location}</p>
              <a href={`mailto:${siteConfig.email}`}>Email me</a>
              <a href={siteConfig.linkedin}>LinkedIn</a>
            </div>
          </div>
        </section>

        <div className="cv-background">
          <section id="experience" aria-labelledby="experience-title">
            <h2 id="experience-title">Experience</h2>
            <ol className="cv-roles">
              {workHistory.map((role) => (
                <li key={role.company}>
                  <p className="cv-date">{role.date}</p>
                  <div>
                    <h3>{role.company.split(" · ")[0]}</h3>
                    <p className="cv-role-title">{role.title}</p>
                    <ul>
                      {role.bullets.slice(0, 2).map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <aside className="cv-sidebar">
            <section id="skills" aria-labelledby="skills-title">
              <h2 id="skills-title">Skills</h2>
              <dl>
                {skillGroups.map((group) => (
                  <div key={group.label}><dt>{group.label}</dt><dd>{group.stack}</dd></div>
                ))}
              </dl>
            </section>
            <section id="education" aria-labelledby="education-title">
              <h2 id="education-title">Education</h2>
              <p><strong>{education.degree}</strong></p>
              <p>{education.university}</p>
              <p className="cv-date">{education.dates}</p>
            </section>
          </aside>
        </div>

        <section className="cv-work" id="projects" aria-labelledby="projects-title">
          <div className="cv-section-head">
            <h2 id="projects-title">Selected work</h2>
            <a href={siteConfig.github}>GitHub profile</a>
          </div>
          <div className="cv-projects">
            {projects.map((project) => (
              <article className="cv-project" key={project.num}>
                <h3>{project.name}</h3>
                <p className="cv-project-stack">{project.tags.join(" · ")}</p>
                <p>{featuredProjects.find((item) => item.num === project.num)?.summary ?? project.solution}</p>
                <details>
                  <summary>Case study</summary>
                  <p><strong>Challenge</strong> {project.challenge}</p>
                  <p><strong>Approach</strong> {project.solution}</p>
                  <p><strong>Outcome</strong> {project.impact}</p>
                </details>
              </article>
            ))}
          </div>
        </section>

        <section className="cv-contact" id="contact" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">Have a project in mind?</h2>
            <p>Get in touch for Flutter development and mobile app integrations.</p>
          </div>
          <a className="cv-button cv-button-primary" href={`mailto:${siteConfig.email}`}>Email Muhammad</a>
        </section>
      </main>

      <footer className="cv-footer cv-wrap">
        <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        <nav aria-label="Footer">
          <Link href="/blog">Blog</Link>
          <Link href="/privacy-policy">Privacy</Link>
        </nav>
      </footer>
    </div>
  );
}
