"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { experience, heroStats, projects, siteConfig } from "@/lib/data";
import "./portfolio-experience.css";

type Project = (typeof projects)[number];

const chapters = [
  { id: "top", label: "Intro" },
  { id: "projects", label: "Work" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "learning", label: "Learning" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function PortfolioExperience() {
  const [paused, setPaused] = useState(false);
  const [chapter, setChapter] = useState("top");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);
  useEffect(() => {
    const sections = chapters.map(({ id }) => document.getElementById(id)).reverse();
    let frame: number | null = null;

    function update() {
      frame = null;
      const { scrollHeight, clientHeight, scrollTop } = document.documentElement;
      if (scrollTop > 0 && scrollHeight - clientHeight - scrollTop <= 2) {
        setChapter("contact");
        return;
      }
      const chapterLine = window.innerHeight * 0.4;
      const current = sections.find((section) =>
        section && section.getBoundingClientRect().top <= chapterLine,
      );
      setChapter(current?.id ?? "top");
    }

    function scheduleUpdate() {
      if (frame === null) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);
  const filtered = projects.filter(
    (p) =>
      filter === "All" ||
      (filter === "Backend"
        ? p.tags.includes("Node.js")
        : !p.tags.includes("Node.js")),
  );
  const openProject = (p: Project, button: HTMLButtonElement) => {
    trigger.current = button;
    setSelected(p);
  };
  return (
    <div className={`px-experience${paused ? " px-paused" : ""}`}>
      <a className="px-skip" href="#projects">
        Skip to projects
      </a>
      <section className="px-hero" id="top" aria-labelledby="portfolio-title">
        <div className="px-wrap px-hero-grid">
          <div className="px-hero-copy">
            <p className="px-kicker">Founder & CEO of HaddiDev · Lahore, Pakistan</p>
            <h1 id="portfolio-title">Muhammad<br /><span>Haddi.</span></h1>
            <p className="px-intro">
              I build Flutter apps for iOS and Android and Node.js APIs through
              HaddiDev, my independent software development brand.
            </p>
            <div className="px-actions">
              <a className="px-button" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
              <a className="px-secondary" href="#contact">Get in touch</a>
            </div>
          </div>
          <figure className="px-portrait">
            <div className="px-portrait-media">
              <Image
                src={siteConfig.image}
                alt={siteConfig.imageAlt}
                fill
                priority
                sizes="(max-width: 700px) 86vw, (max-width: 1410px) 43vw, 560px"
              />
            </div>
            <figcaption className="px-portrait-caption">
              <span className="px-availability"><span /> Open to freelance and full-time work</span>
            </figcaption>
          </figure>
          <dl className="px-hero-facts" aria-label="Career highlights">
            {heroStats.map(({ n, l }) => (
              <div key={l}><dt>{l === "Years" ? "Years building" : l}</dt><dd>{n}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <nav className="px-chapters" aria-label="Portfolio chapters">
        <div className="px-wrap px-chapters-inner">
          <div className="px-chapter-links">
            {chapters.map(({ id, label }) => (
              <a key={id} href={`#${id}`} aria-current={chapter === id ? "location" : undefined}>
                {label}
              </a>
            ))}
          </div>
          <button
            type="button"
            className="px-motion"
            onClick={() => setPaused(!paused)}
            aria-pressed={paused}
          >
            <span className="px-motion-icon" aria-hidden="true" />
            <span>Pause motion</span>
          </button>
        </div>
      </nav>
      <section className="px-section px-wrap" id="projects">
        <div className="px-section-head">
          <div>
            <span className="px-kicker">01 / SELECTED WORK</span>
            <h2>
              Selected projects
            </h2>
          </div>
          <p>
            Case studies from my Flutter and backend work.
          </p>
        </div>
        <div className="px-filters" role="group" aria-label="Filter projects">
          {["All", "Mobile", "Backend"].map((f) => (
            <button
              key={f}
              className={filter === f ? "active" : ""}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
              {f === "All" && <small>{projects.length}</small>}
            </button>
          ))}
        </div>
        <p className="px-sr-only" role="status">{filtered.length} projects</p>
        <div className="px-projects">
          {filtered.map((p) => (
            <article
              className={`px-project px-project-${p.num}`}
              key={p.num}
            >
              <button
                className="px-project-open"
                onClick={(e) => openProject(p, e.currentTarget)}
                aria-label={`View ${p.name} case study`}
              >
                <div className="px-project-art">
                      <Image
                    src={p.image}
                    alt={`${p.name} interface illustration`}
                    width={800}
                    height={500}
                  />
                </div>
                <div className="px-project-info">
                  <div>
                    <p>{p.tags.join(" / ")}</p>
                    <h3>{p.name}</h3>
                  </div>
                  <span>↗</span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>
      <section className="px-about-section" id="about">
        <div className="px-wrap px-about-grid">
          <div className="px-about-visual">
            <div className="px-photo-halo" />
            <div className="px-photo-frame">
              <Image
                src={siteConfig.image}
                alt={siteConfig.imageAlt}
                width={420}
                height={520}
                sizes="(max-width: 760px) 85vw, 420px"
              />
              <span>
                MUHAMMAD HADDI
                <br />
                <small>THE HUMAN BEHIND THE CODE</small>
              </span>
            </div>
            <div className="px-location">
              <i /> Lahore, PK <span>↗</span>
            </div>
            <span className="px-about-star" aria-hidden="true">
              ✳
            </span>
          </div>
          <div className="px-about-copy">
            <span className="px-kicker">02 / A LITTLE ABOUT ME</span>
            <h2>
              About me
            </h2>
            <p>
              I’m Haddi, a software engineer who cares as much about how an app
              feels as how it works. I’ve spent three years shipping Flutter
              apps with teams across Lahore — from field-team CRMs to
              livestreaming and subscription products.
            </p>
            <p>
              I like clean architecture, small details, and solving the problem
              behind the ticket. These days, I’m also getting hands-on with AI
              engineering, one experiment at a time.
            </p>
            <div className="px-about-facts">
              <div>
                <strong>3+</strong>
                <span>YEARS OF CRAFT</span>
              </div>
              <div>
                <strong>10+</strong>
                <span>APPS SHIPPED</span>
              </div>
            </div>
            <a
              className="px-secondary"
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              More about my journey ↗
            </a>
          </div>
        </div>
      </section>
      <section className="px-section px-wrap" id="services">
        <div className="px-section-head">
          <div>
            <span className="px-kicker">03 / WHAT I BRING</span>
            <h2>
              How I can help
            </h2>
          </div>
          <a className="px-secondary" href="#contact">
            Let’s build something ↗
          </a>
        </div>
        <div className="px-services">
          {[
            {
              n: "01",
              symbol: "▱",
              title: "Mobile experiences",
              text: "Production-ready Flutter apps for iOS and Android. Thoughtful UI, clean architecture, and the details that make it feel native.",
              tags: "Flutter · Dart · Riverpod",
            },
            {
              n: "02",
              symbol: "⌘",
              title: "Connected products",
              text: "The backend that makes your app work. APIs, authentication, subscriptions, notifications, and integrations that fit the product.",
              tags: "Node.js · MongoDB · Firebase",
            },
            {
              n: "03",
              symbol: "✳",
              title: "Ideas into first releases",
              text: "From an early concept to a working MVP. A practical approach to shipping, learning, and improving — including AI API integrations.",
              tags: "MVPs · REST APIs · AI integrations",
            },
          ].map((s) => (
            <article className="px-service" key={s.n}>
              <div>
                <span>{s.n}</span>
                <b aria-hidden="true">{s.symbol}</b>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <small>{s.tags}</small>
            </article>
          ))}
        </div>
      </section>
      <section className="px-now-section" id="learning">
        <div className="px-wrap px-now-grid">
          <div>
            <span className="px-kicker">04 / THE NEXT CHAPTER</span>
            <h2>
              Built on Flutter.
              <br />
              <span className="px-gradient">Growing into AI.</span>
            </h2>
            <p>
              I’m learning in public, building small experiments, and connecting
              the dots between mobile apps and intelligent software.
            </p>
            <div className="px-learning-tags">
              {["LLMs", "AI agents", "LangGraph", "RAG", "MCP", "NestJS"].map(
                (t) => (
                  <span key={t}>{t}</span>
                ),
              )}
            </div>
            <Link className="px-secondary" href="/blog">
              Notes from the journey ↗
            </Link>
          </div>
          <div className="px-terminal">
            <div className="px-terminal-bar">
              <i />
              <i />
              <i />
              <span>haddi / always-learning</span>
            </div>
            <div className="px-terminal-body">
              <p>
                <span>~</span> what&apos;s next?
              </p>
              <div>
                <span className="px-terminal-line">01</span>
                <span>foundation:</span>
                <strong> Flutter & Dart</strong>
              </div>
              <div>
                <span className="px-terminal-line">02</span>
                <span>exploring:</span>
                <strong> AI engineering</strong>
              </div>
              <div>
                <span className="px-terminal-line">03</span>
                <span>building:</span>
                <strong> agents & integrations</strong>
              </div>
              <div>
                <span className="px-terminal-line">04</span>
                <span>mindset:</span>
                <strong> never stop learning</strong>
              </div>
              <p className="px-terminal-end">
                → One experiment at a time.
                <span className="px-caret" />
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="px-section px-wrap" id="experience">
        <div className="px-section-head">
          <div>
            <span className="px-kicker">05 / EXPERIENCE</span>
            <h2>
              Work experience
            </h2>
          </div>
        </div>
        <div className="px-timeline">
          {experience
            .filter((e) => !e.current)
            .map((e, i) => (
              <details className="px-job" key={e.company}>
                <summary>
                  <span className="px-job-date">{e.date}</span>
                  <div>
                    <h3>{e.company.split(" · ")[0]}</h3>
                    <p>{e.title}</p>
                  </div>
                  <span className="px-job-badge">
                    {i === 0 ? "CURRENT" : "LAHORE"}
                  </span>
                  <span className="px-job-expand">+</span>
                </summary>
                <ul>
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </details>
            ))}
        </div>
      </section>
      <footer className="px-footer" id="contact">
        <div className="px-wrap">
          <div className="px-footer-top">
            <span className="px-availability">
              <span /> OPEN TO FREELANCE & FULL-TIME
            </span>
          </div>
          <a className="px-footer-heading" href={`mailto:${siteConfig.email}`}>
            Your next idea.
            <br />
            <span>Let’s build it.</span>
            <b>↗</b>
          </a>
          <div className="px-footer-contact">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email} ↗</a>
            <div>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
              <Link href="/blog">Blog ↗</Link>
            </div>
          </div>
          <div className="px-footer-bottom">
            <span>© {new Date().getFullYear()} Muhammad Haddi</span>
            <Link href="/privacy-policy">Privacy</Link>
            <a href="#top">Back to top ↑</a>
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
              PROJECT {selected.num} / CASE STUDY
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
            <div className="px-learning-tags">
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
