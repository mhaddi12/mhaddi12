"use client";

import { useState } from "react";
import { data, ProjectCard } from "./PortfolioUI";

export default function ProjectsGrid() {
  const [filter, setFilter] = useState("all");
  const [changed, setChanged] = useState(false);
  const projects = data.projects.filter(
    (project) => filter === "all" || project.filter === filter,
  );
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {[
          ["all", "All projects"],
          ["backend", "Backend & commerce"],
          ["mobile", "Mobile apps"],
        ].map(([value, label]) => (
          <button
            type="button"
            key={value}
            aria-pressed={filter === value}
            onClick={() => {
              setFilter(String(value));
              setChanged(true);
            }}
          >
            {label}{" "}
            <span>
              {
                data.projects.filter(
                  (p) => value === "all" || p.filter === value,
                ).length
              }
            </span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {changed ? `${projects.length} projects shown.` : ""}
      </p>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} level={2} />
        ))}
      </div>
    </>
  );
}
