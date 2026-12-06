import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/data";
import { caseStudies, employers } from "@/lib/portfolio";
import PortfolioFrame, { ContactLinks } from "./PortfolioFrame";
import { EmploymentCards, ProjectCards } from "./PortfolioListings";

export default function PortfolioHome() {
  return (
    <PortfolioFrame current="/">
      <section className="pf-blueprint" aria-labelledby="pf-title">
        <div className="pf-wrap pf-blueprint-inner">
          <p className="pf-drawing-key">HaddiDev / Flutter development</p>
          <div className="pf-title-guide">
            <h1 id="pf-title">{siteConfig.name}</h1>
          </div>
          <p className="pf-drawing-key pf-drawing-location">{siteConfig.location}</p>
        </div>
      </section>

      <div className="pf-wrap">
        <section className="pf-intro" id="about" aria-labelledby="intro-title">
          <Image className="pf-portrait" src={siteConfig.image} alt={siteConfig.imageAlt}
            width={360} height={360} sizes="(max-width: 620px) 108px, 154px" priority />
          <div>
            <h2 id="intro-title">Hi, I’m Muhammad. I build Flutter apps for iOS and Android.</h2>
            <p>I work on app architecture, subscriptions, and integrations, and take releases through the App Store and Google Play.</p>
            <div className="pf-intro-links">
              <Link className="pf-button" href="/resume">View résumé</Link>
              <ContactLinks />
            </div>
          </div>
        </section>
        <section className="pf-section" id="experience" aria-labelledby="employment-title">
          <div className="pf-section-heading">
            <h2 id="employment-title">Employment</h2>
            <Link className="pf-index-link" href="/employment">All employment <span aria-hidden="true">→</span></Link>
          </div>
          <EmploymentCards entries={employers.slice(0, 3)} />
        </section>
        <section className="pf-section" id="projects" aria-labelledby="projects-title">
          <div className="pf-section-heading">
            <h2 id="projects-title">Selected projects</h2>
            <Link className="pf-index-link" href="/projects">All projects <span aria-hidden="true">→</span></Link>
          </div>
          <ProjectCards entries={caseStudies.slice(0, 3)} />
        </section>
      </div>
    </PortfolioFrame>
  );
}
