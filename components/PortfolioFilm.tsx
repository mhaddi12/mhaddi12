"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { experience, heroStats, projects, siteConfig } from "@/lib/data";

type Project = (typeof projects)[number];

const shots = [
  { id: "portrait", path: "/portfolio/intro.webp" },
  { id: "desk", path: "/portfolio/work.webp" },
  { id: "studio", path: "/portfolio/experience.webp" },
  { id: "seated", path: "/portfolio/contact.webp" },
] as const;

const scenes = [
  { id: "top", title: "Intro", shot: "portrait", zoom: 1 },
  { id: "film-about", title: "About", shot: "portrait", zoom: 1.16 },
  { id: "film-work", title: "Work", shot: "desk", zoom: 1 },
  { id: "film-stack", title: "Skills", shot: "desk", zoom: 1.14 },
  { id: "film-experience", title: "Experience", shot: "studio", zoom: 1 },
  { id: "film-contact", title: "Contact", shot: "seated", zoom: 1.04 },
] as const;

const featuredProjects = projects.slice(0, 3);
const recentRoles = experience.filter((role) => !role.current).slice(0, 2);
const coreSkills = ["Flutter", "Dart", "Riverpod", "Node.js", "Firebase", "PostgreSQL"];

export default function PortfolioFilm({
  paused,
  onToggleMotion,
  onOpenProject,
}: {
  paused: boolean;
  onToggleMotion: () => void;
  onOpenProject: (project: Project, trigger: HTMLButtonElement) => void;
}) {
  const [active, setActive] = useState(0);
  const sequence = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panels = [...(sequence.current?.querySelectorAll("section") ?? [])];
    const layers = [...(stage.current?.querySelectorAll<HTMLElement>(".px-film-image") ?? [])];
    let frame: number | undefined;

    function update() {
      frame = undefined;
      const height = stage.current?.clientHeight || window.innerHeight;
      const tops = panels.map((panel) => panel.getBoundingClientRect().top);
      let entering = 0;
      for (let index = 1; index < tops.length && tops[index] <= height * 0.82; index++) {
        entering = index;
      }
      const target = scenes[entering];
      const previous = scenes[Math.max(0, entering - 1)];
      const fraction = entering ? Math.min(1, (0.82 - tops[entering] / height) / 0.72) : 1;
      const blend = fraction * fraction * (3 - 2 * fraction);
      setActive(entering && fraction < 0.5 ? entering - 1 : entering);

      for (const layer of layers) {
        const isPrevious = layer.dataset.shot === previous.shot;
        const isTarget = layer.dataset.shot === target.shot;
        const opacity = isPrevious && isTarget ? 1 : isTarget ? blend : isPrevious ? 1 - blend : 0;
        const zoom = isPrevious && isTarget
          ? previous.zoom + (target.zoom - previous.zoom) * blend
          : isTarget ? target.zoom + (1 - blend) * 0.045 : previous.zoom + blend * 0.035;
        layer.style.setProperty("--shot-opacity", opacity.toFixed(3));
        layer.style.setProperty("--shot-zoom", zoom.toFixed(3));
      }
    }

    function schedule() {
      if (frame === undefined) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, []);

  const next = scenes[active + 1];

  return (
    <div className="px-film" data-scene={scenes[active].id}>
      <div className="px-film-stage" ref={stage} aria-hidden="true">
        {shots.map(({ id, path }, index) => (
          <div className="px-film-image" key={id} data-shot={id} data-active={scenes[active].shot === id}>
            <Image
              src={path}
              alt=""
              fill
              sizes="(max-width: 820px) 114svh, 100vw"
              priority={index === 0}
              fetchPriority={index === 0 ? undefined : "low"}
            />
          </div>
        ))}
      </div>

      <div className="px-film-controls">
        <nav className="px-chapters" aria-label="Portfolio chapters">
          {scenes.map(({ id, title }, index) => (
            <a key={id} href={`#${id}`} aria-current={active === index ? "location" : undefined}>
              <span>{title}</span>
            </a>
          ))}
        </nav>
        <div className="px-film-controls-bottom">
          <a className="px-film-next" href={next ? `#${next.id}` : "#projects"}>
            {active === 0 ? "Scroll to explore" : next ? `Next: ${next.title}` : "All projects"}
            <span aria-hidden="true">↓</span>
          </a>
          <button className="px-motion" type="button" aria-pressed={paused} onClick={onToggleMotion}>
            <span aria-hidden="true" className="px-motion-icon" />
            Pause motion
          </button>
        </div>
      </div>

      <div className="px-film-sequence" ref={sequence}>
        <section className="px-film-scene px-hero" id="top" aria-labelledby="portfolio-title">
          <div className="px-film-inner">
            <div className="px-film-intro">
              <p className="px-film-label">Flutter &amp; full-stack developer</p>
              <h1 id="portfolio-title">Muhammad <em>Haddi</em></h1>
              <p>I build mobile apps and the systems behind them at HaddiDev.</p>
              <p className="px-film-availability"><span aria-hidden="true" /> Lahore, Pakistan · Open to work</p>
            </div>
          </div>
        </section>

        <section className="px-film-scene" id="film-about" aria-labelledby="film-about-title">
          <div className="px-film-inner">
            <div className="px-film-panel">
              <span className="px-film-anchor" id="about" />
              <p className="px-film-label">About</p>
              <h2 id="film-about-title">From first idea to app store.</h2>
              <p>I’m the founder of HaddiDev. I’ve built everything from field-team CRMs to live streaming and subscription apps, working across Flutter interfaces and Node.js APIs.</p>
              <dl className="px-film-facts" aria-label="Career highlights">
                {heroStats.map(({ n, l }) => (
                  <div key={l}><dt>{l === "Years" ? "Years building" : l}</dt><dd>{n}</dd></div>
                ))}
              </dl>
              <a className="px-film-link" href="#film-experience">See my experience <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </section>

        <section className="px-film-scene px-film-scene-right" id="film-work" aria-labelledby="film-work-title">
          <div className="px-film-inner">
            <div className="px-film-panel">
              <p className="px-film-label">Selected work</p>
              <h2 id="film-work-title">Apps in the wild.</h2>
              <div className="px-film-projects">
                {featuredProjects.map((project) => (
                  <button key={project.num} onClick={(event) => onOpenProject(project, event.currentTarget)}>
                    <Image src={project.image} alt="" width={86} height={56} />
                    <span>{project.name}<small>{project.tags.slice(0, 2).join(" · ")}</small></span>
                    <span className="px-film-project-arrow" aria-hidden="true">+</span>
                  </button>
                ))}
              </div>
              <a className="px-film-link" href="#projects">Browse all {projects.length} projects <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>

        <section className="px-film-scene px-film-scene-right" id="film-stack" aria-labelledby="film-stack-title">
          <div className="px-film-inner">
            <div className="px-film-panel">
              <p className="px-film-label">My stack</p>
              <h2 id="film-stack-title">Mobile, backend, and AI.</h2>
              <p>I build and ship cross-platform apps, connect them to backends, and prototype AI integrations for existing products.</p>
              <ul className="px-film-tags" aria-label="Technologies">
                {coreSkills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
              <div className="px-film-links">
                <a className="px-film-link" href="#services">View services <span aria-hidden="true">↓</span></a>
                <Link className="px-film-link" href="/blog">Read the blog <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
        </section>

        <section className="px-film-scene px-film-scene-right" id="film-experience" aria-labelledby="film-experience-title">
          <div className="px-film-inner">
            <div className="px-film-panel">
              <p className="px-film-label">Experience</p>
              <h2 id="film-experience-title">The teams I’ve built with.</h2>
              <ul className="px-film-roles">
                {recentRoles.map((role) => (
                  <li key={role.company}>
                    <strong>{role.company.split(" · ")[0]}</strong>
                    <span>{role.title} · {role.date}</span>
                  </li>
                ))}
              </ul>
              <a className="px-film-link" href="#experience">See full work history <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>

        <section className="px-film-scene" id="film-contact" aria-labelledby="film-contact-title">
          <div className="px-film-inner">
            <div className="px-film-panel">
              <p className="px-film-label">Contact</p>
              <h2 id="film-contact-title">Have an app in mind?</h2>
              <p>I’m open to freelance projects and full-time roles. Email me about what you’re building.</p>
              <div className="px-film-links">
                <a className="px-film-link" href={`mailto:${siteConfig.email}`}>Email me <span aria-hidden="true">→</span></a>
                <a className="px-film-link" href={siteConfig.linkedin}>LinkedIn <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
