import Link from "next/link";
import {
  ArticleList,
  Contact,
  data,
  ExperienceItem,
  Frame,
  Icon,
  PageIntro,
  Portrait,
  ProjectArtwork,
  ProjectCard,
  Skills,
  Tags,
  type Project,
} from "./PortfolioUI";
import { PrintResume } from "./Actions";
import ProjectsGrid from "./ProjectsGrid";
import { featuredWriting } from "@/lib/article-edits";

function ProfilePhoto() {
  return (
    <figure className="snapshot">
      <div className="print">
        <Portrait hero />
        <figcaption>Muhammad Haddi</figcaption>
      </div>
      <span className="stamp" aria-hidden="true">
        <Icon name="code" size={40} />
      </span>
    </figure>
  );
}

export function Home() {
  const selected = [
    data.projects[0],
    data.projects[1],
    data.projects[3],
    data.projects[2],
  ];
  return (
    <Frame>
      <main id="main" tabIndex={-1}>
        <span id="top" />
        <section className="hero container" id="about">
          <div className="hero-label">
            <span className="signal" aria-hidden="true" />
            Software Engineer <span className="divider" /> Lahore, PK
          </div>
          <h1>
            Muhammad
            <br />
            <em>Haddi.</em>
            <svg
              className="flourish"
              aria-hidden="true"
              viewBox="0 0 180 82"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 53C42 67 93 43 83 19C74 -2 42 38 78 58C101 71 137 48 170 16M145 21L172 14L167 41" />
            </svg>
          </h1>
          <ProfilePhoto />
          <p className="intro">
            At <Link href="/projects/dd-teck-sellers">DD Teck</Link>, I build
            the backend that connects Shopify catalogues to orders and payments.
            I also work on Flutter apps and AI tools.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#work">
              View projects <Icon name="down" size={18} />
            </a>
            <Link className="button secondary" href="/resume">
              <Icon name="file" size={17} /> View résumé
            </Link>
            <div className="social">
              <a aria-label="GitHub" href={data.github}>
                <Icon name="github" size={21} />
              </a>
              <a aria-label="LinkedIn" href={data.linkedin}>
                <Icon name="linkedin" size={21} />
              </a>
            </div>
          </div>
        </section>
        <section className="container section" id="work">
          <span id="projects" />
          <div className="section-heading">
            <h2>
              Selected <em>work</em>
            </h2>
            <Link href="/projects" className="text-link">
              All {data.projects.length} projects{" "}
              <Icon name="arrow" size={18} />
            </Link>
          </div>
          <div className="projects-grid">
            {selected.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
        <section
          className="container section experience-layout"
          id="experience"
        >
          <div>
            <div className="section-heading">
              <h2>Experience</h2>
            </div>
            {data.employment.slice(0, 3).map((role) => (
              <ExperienceItem key={role.id} role={role} compact />
            ))}
            <Link className="text-link" href="/employment">
              Full experience <Icon name="arrow" size={18} />
            </Link>
          </div>
          <div className="tools">
            <h2>
              My <em>toolkit</em>
            </h2>
            <Skills />
            <Link className="text-link" href="/about">
              More about me <Icon name="arrow" size={18} />
            </Link>
          </div>
        </section>
        <section className="container section">
          <div className="section-heading">
            <h2>
              Engineering <em>notes</em>
            </h2>
            <Link className="text-link" href="/blog">
              All writing <Icon name="arrow" size={18} />
            </Link>
          </div>
          <ArticleList posts={featuredWriting.slice(0, 2)} />
        </section>
        <Contact />
      </main>
    </Frame>
  );
}

export function ProjectsPage() {
  return (
    <Frame current="/projects">
      <main id="main" tabIndex={-1} className="container section page-section">
        <PageIntro
          title="Project archive"
          description="Explore the systems and mobile apps I’ve worked on, the problems they solve and my role in each."
        />
        <ProjectsGrid />
      </main>
      <Contact />
    </Frame>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  return (
    <Frame current="/projects">
      <main id="main" tabIndex={-1} className="container case-study">
        <Link className="back-link" href="/projects">
          <Icon name="back" size={17} /> All projects
        </Link>
        <div className="case-lead">
          <div className="case-intro">
            <span className="project-category">{project.category}</span>
            <h1>{project.name}</h1>
            <p>{project.summary}</p>
            <Tags items={project.tech} />
            {project.website && (
              <p>
                <a className="text-link" href={project.website} target="_blank" rel="noopener noreferrer">
                  Open {project.name} <Icon name="external" size={18} />
                </a>
              </p>
            )}
            {project.listing && (
              <a href={project.listing} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} on Ignlab Launch`}>
                <img
                  src="https://launch.ignlab.net/badge.php?slug=basketjot"
                  alt="BasketJot on Ignlab Launch"
                  width={210}
                  height={54}
                />
              </a>
            )}
          </div>
          <div className="case-visual">
            <ProjectArtwork kind={project.visual} />
          </div>
        </div>
        <div className="case-layout">
          <article className="case-copy">
            <section>
              <h2>The challenge</h2>
              <p>{project.challenge}</p>
            </section>
            <section>
              <h2>My contribution</h2>
              <p>{project.contribution}</p>
            </section>
            <section>
              <h2>Outcome</h2>
              <p>{project.outcome}</p>
            </section>
          </article>
          <aside>
            <div className="feature-list">
              <h2>Key features</h2>
              <ul>
                {project.features.map((feature) => (
                  <li key={feature}>
                    <Icon name="check" size={17} /> {feature}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
        <section className="related-work">
          <div className="section-heading">
            <h2>More work</h2>
            <Link className="text-link" href="/projects">
              All projects <Icon name="arrow" size={18} />
            </Link>
          </div>
          <div className="related-grid">
            {data.projects
              .filter((p) => p.slug !== project.slug)
              .slice(0, 2)
              .map((p) => (
                <ProjectCard project={p} key={p.slug} />
              ))}
          </div>
        </section>
      </main>
      <Contact />
    </Frame>
  );
}

export function AboutPage() {
  return (
    <Frame current="/about">
      <main id="main" tabIndex={-1} className="container section page-section">
        <div className="about-intro">
          <div>
            <PageIntro
              title="About me"
              description="I’m Muhammad Haddi, a software engineer in Lahore."
            />
            <p className="about-bio">{data.bio}</p>
            <p className="location-line">
              <Icon name="location" size={17} /> Lahore, Pakistan
            </p>
            <a className="button primary" href={`mailto:${data.email}`}>
              Get in touch <Icon name="mail" size={18} />
            </a>
          </div>
          <figure className="portrait-card">
            <Portrait />
            <figcaption>
              Muhammad Haddi <span>Software Engineer at DD Teck Ltd</span>
            </figcaption>
          </figure>
        </div>
        <section className="about-skills section" id="skills">
          <h2>What I work with</h2>
          <Skills />
        </section>
        <section className="education-panel">
          <span className="panel-icon">
            <Icon name="book" size={28} />
          </span>
          <div>
            <h2>{data.education.degree}</h2>
            <p>
              {data.education.school} · {data.education.dates}
            </p>
          </div>
          <Link className="text-link" href="/resume">
            View résumé <Icon name="external" size={18} />
          </Link>
        </section>
      </main>
      <Contact />
    </Frame>
  );
}

export function EmploymentPage() {
  return (
    <Frame current="/employment">
      <main
        id="main"
        tabIndex={-1}
        className="container section page-section narrow"
      >
        <PageIntro
          title="Experience"
          description="From mobile applications and product integrations to full-stack commerce and backend systems."
        />
        <div className="full-experience">
          {data.employment.map((role) => (
            <ExperienceItem key={role.id} role={role} level={2} />
          ))}
        </div>
        <Link className="button primary" href="/resume">
          View printable résumé <Icon name="external" size={18} />
        </Link>
      </main>
      <Contact />
    </Frame>
  );
}

export function ResumePage() {
  return (
    <Frame>
      <main id="main" tabIndex={-1} className="container resume-page">
        <div className="resume-actions">
          <Link className="back-link" href="/">
            <Icon name="back" size={17} /> Back to portfolio
          </Link>
          <PrintResume />
        </div>
        <article className="resume-sheet">
          <header>
            <h1>Muhammad Haddi</h1>
            <p className="resume-role">
              Software Engineer <span>Lahore, Pakistan</span>
            </p>
            <div className="resume-contact">
              <a href={`mailto:${data.email}`}>{data.email}</a>
              <a href={data.github}>GitHub</a>
              <a href={data.linkedin}>LinkedIn</a>
              <a href="https://haddidev.xyz">haddidev.xyz</a>
            </div>
            <p>{data.bio}</p>
          </header>
          <section>
            <h2>Experience</h2>
            {data.employment.map((role) => (
              <ExperienceItem key={role.id} role={role} />
            ))}
          </section>
          <section>
            <h2>Selected projects</h2>
            {data.projects.slice(0, 3).map((project) => (
              <div className="resume-project" key={project.slug}>
                <h3>
                  <Link href={`/projects/${project.slug}`}>{project.name}</Link>
                </h3>
                <p>{project.summary}</p>
              </div>
            ))}
          </section>
          <section>
            <h2>Technical skills</h2>
            <Skills />
          </section>
          <section>
            <h2>Education</h2>
            <h3>{data.education.degree}</h3>
            <p>
              {data.education.school} · {data.education.dates}
            </p>
          </section>
        </article>
      </main>
    </Frame>
  );
}
