import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import data from "@/lib/redesign-data.json";
import { siteConfig } from "@/lib/data";
import { Icon, ProjectArtwork } from "./Artwork";
import Navigation from "./Navigation";
import { AdvertisingPreferences, CopyEmail } from "./Actions";

export { data, Icon, ProjectArtwork };
export type Project = typeof data.projects[number];
export type Employment = typeof data.employment[number];

export function Brand() {
  return <Link className="brand" href="/" aria-label="Muhammad Haddi, home"><span className="brand-mark">mh<span>.</span></span><span>Muhammad Haddi</span></Link>;
}

export function Frame({ current = "", children }: { current?: string; children: ReactNode }) {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-header"><div className="container header-inner"><Brand /><Navigation current={current} /></div></header>
    {children}
    <footer className="site-footer"><div className="container">
      <div className="footer-main"><div><Brand /><p className="footer-description">Software Engineer in Lahore, Pakistan</p></div><div className="footer-links"><a href={data.github}>GitHub <Icon name="external" size={14} /></a><a href={data.linkedin}>LinkedIn <Icon name="external" size={14} /></a><Link href="/resume">Résumé <Icon name="external" size={14} /></Link></div></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Muhammad Haddi</span><span>Built with care, from interface to infrastructure.</span><Link href="/privacy-policy">Privacy</Link><AdvertisingPreferences /></div>
    </div></footer>
  </>;
}

export function Contact() {
  return <section className="contact-section container" id="contact" aria-labelledby="contact-title"><div><span className="section-note">A conversation is a good place to start.</span><h2 id="contact-title">Your next idea.<br />Let’s make it happen.</h2><p>For project enquiries or engineering opportunities,<br className="desktop-only" /> tell me what you’re working on.</p></div><div className="contact-actions"><a className="email-link" href={`mailto:${data.email}`}>{data.email} <Icon name="external" size={28} /></a><CopyEmail email={data.email} /></div></section>;
}

export function Portrait({ small = false, hero = false }: { small?: boolean; hero?: boolean }) {
  return <Image src={siteConfig.image} width={small ? 48 : hero ? 520 : 360} height={small ? 48 : hero ? 520 : 360} priority={hero} sizes={small ? "48px" : hero ? "(max-width: 620px) 78vw, (max-width: 900px) 340px, 420px" : "(max-width: 620px) 256px, 320px"} alt={siteConfig.imageAlt} />;
}

export function Tags({ items }: { items: string[] }) {
  return <ul className="tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function ProjectCard({ project, featured = false, level = 3 }: { project: Project; featured?: boolean; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  return <article className={`project-card${featured ? " featured" : ""}`} data-category={project.filter}>
    <Link className="project-art" href={`/projects/${project.slug}`} aria-label={`View ${project.name} case study`}><ProjectArtwork kind={project.visual} /></Link>
    <div className="project-info"><span className="project-category">{project.category}</span><Heading><Link href={`/projects/${project.slug}`}>{project.name} <Icon name="external" size={22} /></Link></Heading><p>{project.summary}</p>{featured && <ul className="project-points">{project.features.slice(0, 2).map(feature => <li key={feature}><Icon name="check" size={16} />{feature}</li>)}</ul>}<Tags items={project.tech.slice(0, 4)} /></div>
  </article>;
}

export function ExperienceItem({ role, compact = false, level = 3 }: { role: Employment; compact?: boolean; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  return <article className="experience-item" id={role.id}><div className={`company-monogram${"current" in role && role.current ? " current" : ""}`} aria-hidden="true"><Image src={`/employers/${role.id === "dd-teck-ltd" ? "ddteck" : role.id === "optima-geeks" ? "optima" : role.id === "digixvally-llc" ? "digixvalley" : role.id}.webp`} width={42} height={42} sizes="42px" alt="" /></div><div className="experience-info"><div className="experience-heading"><Heading>{role.company}</Heading>{"current" in role && role.current && <span className="current-badge">Current role</span>}</div><p className="role">{role.role}</p><p className="employment-date">{role.dates}</p>{compact ? <p>{role.bullets[0]}</p> : <ul>{role.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>}</div></article>;
}

export function Skills() {
  return <div className="skills-grid">{data.skills.map(skill => <div className="skill-group" key={skill.name}><h3>{skill.name}</h3><p>{skill.items.join(", ")}</p></div>)}</div>;
}

export function PageIntro({ title, description }: { title: string; description: string }) {
  return <div className="page-intro"><h1>{title}</h1><p>{description}</p></div>;
}

export interface ArticleSummary { slug: string; title: string; excerpt: string; tags: string[]; publishedAt: string; views?: number }

export function ArticleList({ posts, level = 3 }: { posts: ArticleSummary[]; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  return <div className="article-list">{posts.map(post => <article className="article-row" key={post.slug}><div className="article-symbol"><Icon name="book" size={23} /></div><div><span className="article-meta">{post.tags[0] || "Engineering"}<span> / </span><time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time>{post.views !== undefined && <span> / {post.views} views</span>}</span><Heading><Link href={`/blog/${post.slug}`} prefetch={false}>{post.title}</Link></Heading><p>{post.excerpt}</p></div><Link className="article-open" href={`/blog/${post.slug}`} prefetch={false} aria-label={`Read ${post.title}`}><Icon name="external" size={24} /></Link></article>)}</div>;
}
