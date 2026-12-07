import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PortfolioFrame, { ContactLinks } from "@/components/PortfolioFrame";
import { siteConfig } from "@/lib/data";
import { education, professionalSummary, skillGroups } from "@/lib/resume";

export const metadata: Metadata = {
  title: "About",
  description: "About Muhammad Haddi, a software engineer in Lahore working across Shopify, backend systems, full-stack development, and AI prototyping.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PortfolioFrame current="/about">
      <div className="pf-wrap pf-page">
        <header className="pf-page-heading pf-about-profile">
          <Image className="pf-portrait" src={siteConfig.image} alt={siteConfig.imageAlt} width={360} height={360} sizes="(max-width: 620px) 108px, 154px" priority />
          <div>
            <h1>About me</h1>
            <p>{professionalSummary} I’m based in {siteConfig.location}.</p>
            <ContactLinks />
          </div>
        </header>
        <section className="pf-section" id="skills" aria-labelledby="about-skills">
          <h2 id="about-skills">Skills</h2>
          <dl className="pf-skills">
            {skillGroups.map(({ label, stack }) => <div key={label}><dt>{label}</dt><dd>{stack}</dd></div>)}
          </dl>
        </section>
        <section className="pf-section" aria-labelledby="about-education">
          <h2 id="about-education">Education</h2>
          <p><strong>{education.degree}</strong></p>
          <p>{education.university} · {education.dates}</p>
          <Link className="pf-button" href="/resume">View résumé</Link>
        </section>
      </div>
    </PortfolioFrame>
  );
}
