"use client";

import { useEffect, useState } from "react";
import { data, ProjectCard } from "./PortfolioUI";

export default function ProjectsGrid() {
  const [filter, setFilter] = useState("all");
  const [ready, setReady] = useState(false);
  const [changed, setChanged] = useState(false);
  useEffect(() => setReady(true), []);
  const projects = data.projects.filter(project => filter === "all" || project.filter === filter);
  return <>
    {ready && <div className="filters" role="group" aria-label="Filter projects">{[["all", "All projects", 7], ["backend", "Backend & commerce", 2], ["mobile", "Mobile apps", 5]].map(([value, label, count]) => <button type="button" key={value} aria-pressed={filter === value} onClick={() => { setFilter(String(value)); setChanged(true); }}>{label} <span>{count}</span></button>)}</div>}
    <p className="sr-only" role="status">{changed ? `${projects.length} projects shown.` : ""}</p>
    <div className="projects-grid">{projects.map(project => <ProjectCard key={project.slug} project={project} level={2} />)}</div>
  </>;
}
