import Link from "next/link";
import { ArticleList, Contact, data, ExperienceItem, Frame, Icon, PageIntro, Portrait, ProjectArtwork, ProjectCard, Skills, Tags, type Project } from "./PortfolioUI";
import { PrintResume } from "./Actions";
import ProjectsGrid from "./ProjectsGrid";
import { featuredWriting } from "@/lib/article-edits";

export function Home() {
  return <Frame><main id="main" tabIndex={-1}>
    <span id="top" />
    <section className="person-hero container" id="about">
      <div className="person-intro">
        <p className="person-role"><span aria-hidden="true" /> Software Engineer in Lahore, Pakistan</p>
        <h1>Muhammad<br />Haddi.</h1>
        <p className="person-description">Backend systems, Shopify integrations, and Flutter apps. I bring the moving parts together.</p>
        <div className="person-actions"><a className="button primary" href="#work">Explore my work <Icon name="arrow" size={19} /></a><Link className="person-resume" href="/resume">View résumé</Link></div>
        <div className="person-social"><a href={data.github}>GitHub <Icon name="external" size={14} /></a><a href={data.linkedin}>LinkedIn <Icon name="external" size={14} /></a><a href={`mailto:${data.email}`}>Email <Icon name="mail" size={15} /></a></div>
      </div>
      <div className="person-portrait">
        <span className="portrait-sun" aria-hidden="true" />
        <span className="portrait-spark" aria-hidden="true">✳</span>
        <figure className="person-photo"><Portrait hero /><figcaption><span className="portrait-caption-icon"><Icon name="code" size={23} /></span><span>Currently building at<strong>DD Teck Ltd</strong></span></figcaption></figure>
      </div>
    </section>
    <section className="container section" id="work"><span id="projects" /><div className="section-heading"><div><h2>Selected work</h2><p>A closer look at the things I build.</p></div><Link className="text-link" href="/projects">All projects <Icon name="arrow" size={18} /></Link></div><div className="selected-grid">{data.projects.slice(0, 3).map((project, i) => <ProjectCard key={project.slug} project={project} featured={i === 0} />)}</div></section>
    <section className="experience-section" id="experience"><div className="container experience-layout"><div><div className="section-heading"><div><h2>Where I’ve been<br />building.</h2><p>My journey through mobile, backend, and commerce.</p></div></div>{data.employment.slice(0, 3).map(role => <ExperienceItem key={role.id} role={role} compact />)}<Link className="text-link" href="/employment">Explore my experience <Icon name="arrow" size={18} /></Link></div><aside className="expertise-panel"><span className="panel-icon"><Icon name="code" size={23} /></span><h2>The tools behind<br />the work.</h2><p>I work across the stack, with attention to how each part fits the product.</p><Skills /><Link className="text-link" href="/about">More about me <Icon name="arrow" size={18} /></Link></aside></div></section>
    <section className="container section writing-section"><div className="section-heading"><div><h2>Things I’m figuring out.</h2><p>Practical notes from the software I build.</p></div><Link className="text-link" href="/blog">All writing <Icon name="arrow" size={18} /></Link></div><ArticleList posts={featuredWriting.slice(0, 2)} /></section>
    <Contact />
  </main></Frame>;
}

export function ProjectsPage() {
  return <Frame current="/projects"><main id="main" tabIndex={-1} className="container section page-section"><PageIntro title="Work, in practice." description="Backend systems, commerce integrations, and mobile products I’ve contributed to." /><ProjectsGrid /></main><Contact /></Frame>;
}

export function CaseStudy({ project }: { project: Project }) {
  return <Frame current="/projects"><main id="main" tabIndex={-1} className="container case-study"><Link className="back-link" href="/projects">← All projects</Link><div className="case-intro"><span className="project-category">{project.category}</span><h1>{project.name}</h1><p>{project.summary}</p><Tags items={project.tech} /></div><div className="case-layout"><article className="case-copy"><section><h2>The challenge</h2><p>{project.challenge}</p></section><section><h2>My contribution</h2><p>{project.contribution}</p></section><section><h2>What it enables</h2><p>{project.outcome}</p></section></article><aside><div className="case-visual"><ProjectArtwork kind={project.visual} /></div><div className="feature-list"><h2>Inside the work</h2><ul>{project.features.map(feature => <li key={feature}><Icon name="check" size={17} /> {feature}</li>)}</ul></div></aside></div><section className="related-work"><div className="section-heading"><h2>More work</h2><Link className="text-link" href="/projects">All projects <Icon name="arrow" size={18} /></Link></div><div className="related-grid">{data.projects.filter(p => p.slug !== project.slug).slice(0, 2).map(p => <ProjectCard project={p} key={p.slug} />)}</div></section></main><Contact /></Frame>;
}

export function AboutPage() {
  return <Frame current="/about"><main id="main" tabIndex={-1} className="container section page-section"><div className="about-intro"><div><PageIntro title="Hi, I’m Muhammad." description="A software engineer connecting product ideas with the systems that make them work." /><p className="about-bio">{data.bio}</p><p className="location-line"><Icon name="location" size={17} /> Based in Lahore, Pakistan</p><a className="button primary" href={`mailto:${data.email}`}>Get in touch <Icon name="mail" size={18} /></a></div><figure className="portrait-card"><Portrait /><figcaption>Muhammad Haddi <span>Software Engineer at DD Teck Ltd</span></figcaption></figure></div><section className="about-skills section" id="skills"><h2>What I work with</h2><Skills /></section><section className="education-panel"><span className="panel-icon"><Icon name="book" size={28} /></span><div><h2>{data.education.degree}</h2><p>{data.education.school} · {data.education.dates}</p></div><Link className="text-link" href="/resume">View résumé <Icon name="external" size={18} /></Link></section></main><Contact /></Frame>;
}

export function EmploymentPage() {
  return <Frame current="/employment"><main id="main" tabIndex={-1} className="container section page-section narrow"><PageIntro title="Experience that connects." description="From mobile applications and product integrations to full-stack commerce and backend systems." /><div className="full-experience">{data.employment.map(role => <ExperienceItem key={role.id} role={role} level={2} />)}</div><Link className="button primary" href="/resume">View printable résumé <Icon name="external" size={18} /></Link></main><Contact /></Frame>;
}

export function ResumePage() {
  return <Frame><main id="main" tabIndex={-1} className="container resume-page"><div className="resume-actions"><Link className="back-link" href="/">← Back to portfolio</Link><PrintResume /></div><article className="resume-sheet"><header><h1>Muhammad Haddi</h1><p className="resume-role">Software Engineer <span>Lahore, Pakistan</span></p><div className="resume-contact"><a href={`mailto:${data.email}`}>{data.email}</a><a href={data.github}>GitHub</a><a href={data.linkedin}>LinkedIn</a><a href="https://haddidev.xyz">haddidev.xyz</a></div><p>{data.bio}</p></header><section><h2>Experience</h2>{data.employment.map(role => <ExperienceItem key={role.id} role={role} />)}</section><section><h2>Selected projects</h2>{data.projects.slice(0, 3).map(project => <div className="resume-project" key={project.slug}><h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3><p>{project.summary}</p></div>)}</section><section><h2>Technical skills</h2><Skills /></section><section><h2>Education</h2><h3>{data.education.degree}</h3><p>{data.education.school} · {data.education.dates}</p></section></article></main></Frame>;
}
