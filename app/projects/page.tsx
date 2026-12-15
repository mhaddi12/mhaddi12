import type { Metadata } from "next";
import PortfolioFrame from "@/components/PortfolioFrame";
import { ProjectCards } from "@/components/PortfolioListings";
import { caseStudies } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description: "Software engineering case studies by Muhammad Haddi, including the DD Teck Sellers portal, Shopify integrations and backend systems.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <PortfolioFrame current="/projects">
      <div className="pf-wrap pf-page">
        <header className="pf-page-heading">
          <h1>Projects</h1>
          <p>Backend systems, commerce integrations and mobile products I’ve worked on.</p>
        </header>
        <ProjectCards entries={caseStudies} />
      </div>
    </PortfolioFrame>
  );
}
