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
          <h2 id="intro-title"><strong>Hi, I’m Muhammad.</strong> I’m a software engineer at DD Teck Ltd.</h2>
          <p>I build backend systems, Shopify integrations and applied AI tools. My current work includes the DD Teck Sellers portal, from catalogue imports and pricing to orders and payments.</p>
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
        <section className="pf-section pf-system" id="system-design" aria-labelledby="system-title">
          <h2 id="system-title">Designing a Shopify catalogue import</h2>
          <p>In <Link href="/projects/dd-teck-sellers">DD Teck Sellers</Link>, SKU matching connects catalogue updates to the right product variants.</p>
          <ol className="pf-system-flow">
            <li><strong>Shopify export</strong><span>Read product and variant rows from a CSV.</span></li>
            <li><strong>Import preview</strong><span>Match variants by SKU and flag duplicates before import.</span></li>
            <li><strong>Seller catalogue</strong><span>Save accepted product and variant data in PostgreSQL.</span></li>
          </ol>
        </section>
      </div>
    </PortfolioFrame>
  );
}
