import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/data";
import "./portfolio.css";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/employment", label: "Employment" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Résumé" },
  { href: "/about", label: "About" },
];

export function ContactLinks() {
  return (
    <ul className="pf-contact-links">
      <li>
        <a href={`mailto:${siteConfig.email}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m4 7 8 6 8-6" />
          </svg>
          Email
        </a>
      </li>
      <li>
        <a href={siteConfig.github}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.03a9.57 9.57 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
          </svg>
          GitHub
        </a>
      </li>
      <li>
        <a href={siteConfig.linkedin}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.5 3h-17A1.5 1.5 0 0 0 2 4.5v15A1.5 1.5 0 0 0 3.5 21h17a1.5 1.5 0 0 0 1.5-1.5v-15A1.5 1.5 0 0 0 20.5 3ZM8 18H5v-8h3v8ZM6.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM19 18h-3v-4.3c0-1-.35-1.6-1.2-1.6-1.1 0-1.8.75-1.8 1.8V18h-3v-8h3v1.1c.53-.75 1.3-1.25 2.6-1.25 2 0 3.4 1.2 3.4 3.8V18Z" />
          </svg>
          LinkedIn
        </a>
      </li>
    </ul>
  );
}

export default function PortfolioFrame({ current, children }: { current: string; children: ReactNode }) {
  return (
    <div className="pf-site" id="top">
      <a className="pf-skip" href="#main">Skip to content</a>
      <header className="pf-header">
        <div className="pf-wrap pf-header-inner">
          <Link className="pf-brand" href="/">
            {siteConfig.name}
          </Link>
          <nav aria-label="Main navigation">
            {navigation.map(({ href, label }) => (
              <Link key={href} href={href} aria-current={current === href ? "page" : undefined}>{label}</Link>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="pf-footer" id="contact">
        <div className="pf-wrap">
          <div className="pf-footer-main">
            <div>
              <h2>Contact</h2>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </div>
            <ContactLinks />
          </div>
          <div className="pf-footer-bottom">
            <small>© {new Date().getFullYear()} {siteConfig.name}</small>
            <nav aria-label="Footer">
              <Link href="/resume">Résumé</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/privacy-policy">Privacy</Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
