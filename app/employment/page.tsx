import type { Metadata } from "next";
import Link from "next/link";
import PortfolioFrame from "@/components/PortfolioFrame";
import { EmployerLogo } from "@/components/PortfolioListings";
import { employers } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Employment",
  description: "Muhammad Haddi’s software engineering experience across Shopify, full-stack applications, backend systems, and mobile development.",
  alternates: { canonical: "/employment" },
};

export default function EmploymentPage() {
  return (
    <PortfolioFrame current="/employment">
      <div className="pf-wrap pf-page">
        <header className="pf-page-heading">
          <h1>Employment</h1>
          <p>From mobile apps and product integrations to full-stack commerce and backend systems at DD Teck Ltd.</p>
        </header>
        <ol className="pf-employment-list">
          {employers.map((role) => (
            <li id={role.slug} key={role.slug}>
              <div className="pf-employer-heading">
                <EmployerLogo role={role} />
                <p className="pf-tile-meta">{role.date}</p>
              </div>
              <div>
                <h2>{role.name}</h2>
                <p className="pf-role-title">{role.title}</p>
                <ul>{role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
        <Link className="pf-button" href="/resume">View résumé</Link>
      </div>
    </PortfolioFrame>
  );
}
