"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { heroStats, projects } from "@/lib/data";

type Project = (typeof projects)[number];

const scenes = [
  { id: "top", title: "Intro" },
  { id: "film-about", title: "About" },
  { id: "film-work", title: "Work" },
  { id: "film-stack", title: "Stack" },
] as const;

const featuredProjects = [projects[0], projects[1], projects[2]];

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

  useEffect(() => {
    const panels = [...(sequence.current?.querySelectorAll("section") ?? [])];
    let frame: number | undefined;

    function update() {
      frame = undefined;
      const line = window.innerHeight * 0.44;
      let current = 0;
      for (const [index, panel] of panels.entries()) {
        if (panel.getBoundingClientRect().top > line) break;
        current = index;
      }
      setActive(current);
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
      <div className="px-film-stage" aria-hidden="true">
        <div className="px-film-image px-film-portrait">
          <Image src="/portfolio/intro.webp" alt="" fill sizes="(max-width: 820px) 114svh, 100vw" priority />
        </div>
        <div className="px-film-image px-film-desk">
          <Image src="/portfolio/work.webp" alt="" fill sizes="(max-width: 820px) 114svh, 100vw" fetchPriority="low" />
        </div>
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
              <p className="px-film-label">About</p>
              <h2 id="film-about-title">From first idea to app store.</h2>
              <p>I’m the founder of HaddiDev. I’ve built everything from field-team CRMs to live streaming and subscription apps, working across Flutter interfaces and Node.js APIs.</p>
              <dl className="px-film-facts" aria-label="Career highlights">
                {heroStats.map(({ n, l }) => (
                  <div key={l}><dt>{l === "Years" ? "Years building" : l}</dt><dd>{n}</dd></div>
                ))}
              </dl>
              <a className="px-film-link" href="#experience">See my experience <span aria-hidden="true">→</span></a>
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
              <p>I ship Flutter and Dart apps, build Node.js APIs, and integrate Firebase and PostgreSQL. I’m exploring how AI can help people inside the apps they already use.</p>
              <div className="px-film-links">
                <a className="px-film-link" href="#services">View services <span aria-hidden="true">↓</span></a>
                <Link className="px-film-link" href="/blog">Read the blog <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
