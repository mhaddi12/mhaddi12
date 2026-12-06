"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { experience, projects, siteConfig, whatImBuilding } from "@/lib/data";
import PortfolioFilm from "./PortfolioFilm";
import "./portfolio-experience.css";

type Project = (typeof projects)[number];

const disciplines = [
  {
    title: "Flutter app development",
    description: "iOS and Android apps from interface design through release, with reusable components and predictable state management.",
    tools: ["Flutter", "Dart", "Riverpod"],
  },
  {
    title: "Backend and integrations",
    description: "APIs, authentication, subscriptions, notifications, and application data tied into your mobile or web product.",
    tools: ["Node.js", "Firebase", "MongoDB"],
  },
  {
    title: "MVPs and AI features",
    description: "Turn a product brief into a focused first release, or bring an AI integration into an existing app.",
    tools: ["REST APIs", "AI integrations"],
  },
];

export default function PortfolioExperience() {
  const [paused, setPaused] = useState(false);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const [trackState, setTrackState] = useState({ atStart: true, atEnd: true });
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);

  const updateTrack = useCallback(() => {
    const rail = track.current;
    if (!rail) return;
    const atStart = rail.scrollLeft <= 2;
    const atEnd = rail.scrollWidth - rail.clientWidth - rail.scrollLeft <= 2;
    setTrackState((previous) => previous.atStart === atStart && previous.atEnd === atEnd
      ? previous
      : { atStart, atEnd });
  }, []);

  useEffect(() => {
    const rail = track.current;
    if (!rail) return;
    rail.scrollLeft = 0;
    updateTrack();
    const resize = new ResizeObserver(updateTrack);
    resize.observe(rail);
    return () => resize.disconnect();
  }, [filter, updateTrack]);

  function moveTrack(direction: -1 | 1) {
    const rail = track.current;
    const card = rail?.firstElementChild;
    if (!rail || !card) return;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    rail.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: paused || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  const filtered = projects.filter(
    (project) => filter === "All" || project.tags.includes("Node.js") === (filter === "Backend"),
  );

  function openProject(project: Project, button: HTMLButtonElement) {
    trigger.current = button;
    setSelected(project);
  }

  return (
    <div className={`px-experience${paused ? " px-paused" : ""}`}>
      <a className="px-skip" href="#projects">Skip to projects</a>
      <PortfolioFilm
        paused={paused}
        onToggleMotion={() => setPaused((current) => !current)}
        onOpenProject={openProject}
      />
      <section className="px-editorial px-wrap" id="projects" aria-labelledby="projects-title">
        <header className="px-editorial-head">
          <h2 id="projects-title">Project archive</h2>
          <p>Case studies from my Flutter and backend work.</p>
        </header>
        <div className="px-gallery-toolbar">
          <div className="px-filters" role="group" aria-label="Filter projects">
            {["All", "Mobile", "Backend"].map((name) => (
              <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
                {name}
              </button>
            ))}
          </div>
          <div className="px-gallery-controls" role="group" aria-label="Scroll projects">
            <button aria-label="Previous project" disabled={trackState.atStart} onClick={() => moveTrack(-1)}>←</button>
            <button aria-label="Next project" disabled={trackState.atEnd} onClick={() => moveTrack(1)}>→</button>
          </div>
        </div>
        <p className="px-sr-only" role="status">{filtered.length} projects</p>
        <div className="px-projects" ref={track} onScroll={updateTrack}>
          {filtered.map((project) => (
            <article className="px-project" key={project.num}>
              <button
                className="px-project-open"
                onClick={(event) => openProject(project, event.currentTarget)}
                aria-label={`View ${project.name} case study`}
              >
                <div className="px-project-art">
                  <Image src={project.image} alt="" width={800} height={500} />
                </div>
                <div className="px-project-info">
                  <div>
                    <p>{project.tags.join(" · ")}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <span aria-hidden="true">+</span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="px-editorial px-wrap" id="services" aria-labelledby="services-title">
        <header className="px-editorial-head">
          <h2 id="services-title">How I can help</h2>
          <a className="px-secondary" href="#film-contact">Discuss a project →</a>
        </header>
        <div className="px-services">
          {disciplines.map((service) => (
            <article className="px-service" key={service.title}>
              <h3>{service.title}</h3>
              <div>
                <p>{service.description}</p>
                <ul className="px-film-tags" aria-label="Technologies">
                  {service.tools.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-editorial px-wrap" id="experience" aria-labelledby="experience-title">
        <header className="px-editorial-head">
          <h2 id="experience-title">Work experience</h2>
        </header>
        <div className="px-timeline">
          {experience.filter((role) => !role.current).map((role) => (
            <details className="px-job" key={role.company}>
              <summary>
                <span className="px-job-date">{role.date}</span>
                <span className="px-job-role">
                  <strong>{role.company.split(" · ")[0]}</strong>
                  <span>{role.title}</span>
                </span>
                <span className="px-job-expand" aria-hidden="true" />
              </summary>
              <ul>{role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
            </details>
          ))}
        </div>
      </section>

      <section className="px-editorial px-wrap" id="learning" aria-labelledby="learning-title">
        <header className="px-editorial-head">
          <h2 id="learning-title">What I’m exploring</h2>
          <Link className="px-secondary" href="/blog">Read my notes →</Link>
        </header>
        <div className="px-experiments">
          {whatImBuilding.slice(0, 3).map((experiment) => (
            <article key={experiment.name}>
              <p className="px-kicker">{experiment.status}</p>
              <h3>{experiment.name}</h3>
              <p>{experiment.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="px-footer" id="contact">
        <div className="px-wrap">
          <div className="px-footer-main">
            <h2>Let’s talk.</h2>
            <a className="px-footer-email" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </div>
          <div className="px-footer-bottom">
            <span>© {new Date().getFullYear()} Muhammad Haddi</span>
            <nav aria-label="Footer">
              <a href={siteConfig.github}>GitHub</a>
              <a href={siteConfig.linkedin}>LinkedIn</a>
              <Link href="/blog">Blog</Link>
              <Link href="/privacy-policy">Privacy</Link>
              <a href="#top">Back to top ↑</a>
            </nav>
          </div>
        </div>
      </footer>
      <dialog
        className="px-dialog"
        ref={dialog}
        onClose={() => {
          setSelected(null);
          trigger.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            const r = e.currentTarget.getBoundingClientRect();
            if (
              e.clientX < r.left ||
              e.clientX > r.right ||
              e.clientY < r.top ||
              e.clientY > r.bottom
            )
              dialog.current?.close();
          }
        }}
        aria-labelledby="px-project-title"
      >
        <button
          className="px-dialog-close"
          onClick={() => dialog.current?.close()}
          aria-label="Close case study"
        >
          ×
        </button>
        {selected && (
          <>
            <span className="px-kicker">
              Case study
            </span>
            <h2 id="px-project-title">{selected.name}</h2>
            <Image
              src={selected.image}
              alt={`${selected.name} interface illustration`}
              width={800}
              height={500}
            />
            <p>{selected.description}</p>
            {[
              ["The challenge", selected.challenge],
              ["The approach", selected.solution],
              ["The outcome", selected.impact],
            ].map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
            <div className="px-case-tags">
              {selected.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
