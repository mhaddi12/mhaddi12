import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/data";
import "./portfolio.css";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/employment", label: "Employment" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Résumé" },
];

export function ContactLinks() {
  return (
    <ul className="pf-contact-links">
      <li><a href={`mailto:${siteConfig.email}`}>Email</a></li>
      <li><a href={siteConfig.github}>GitHub</a></li>
      <li><a href={siteConfig.linkedin}>LinkedIn</a></li>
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
            <span className="pf-monogram" aria-hidden="true">MH</span>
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
              <h2>Have a project in mind?</h2>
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
