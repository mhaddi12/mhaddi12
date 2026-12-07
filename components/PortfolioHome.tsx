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
        <div className="pf-blueprint-inner">
          <div className="pf-title-guide">
            <h1 id="pf-title"><span>Muhammad</span>{" "}<span>Haddi</span></h1>
          </div>
          <p>Software engineer <span aria-hidden="true">/</span> {siteConfig.location}</p>
        </div>
      </section>

      <div className="pf-wrap">
        <section className="pf-intro" id="about" aria-labelledby="intro-title">
          <h2 id="intro-title"><strong>Hi, I’m Muhammad.</strong> I’m a software engineer at DD Teck Ltd and build Flutter apps for iOS and Android.</h2>
          <Image className="pf-portrait" src={siteConfig.image} alt={siteConfig.imageAlt}
            width={360} height={360} sizes="(max-width: 620px) 168px, 248px" priority />
          <ContactLinks />
          <Link className="pf-button" href="/resume">View résumé</Link>
        </section>
        <section className="pf-section" id="experience" aria-labelledby="employment-title">
          <h2 className="pf-section-heading" id="employment-title">Employment</h2>
          <EmploymentCards entries={employers} />
          <Link className="pf-index-link" href="/employment">All employment <span aria-hidden="true">→</span></Link>
        </section>
        <section className="pf-section" id="projects" aria-labelledby="projects-title">
          <h2 className="pf-section-heading" id="projects-title">Selected projects</h2>
          <ProjectCards entries={caseStudies.slice(0, 3)} />
          <Link className="pf-index-link" href="/projects">All projects <span aria-hidden="true">→</span></Link>
        </section>
      </div>
    </PortfolioFrame>
  );
}
