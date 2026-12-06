import { projects } from "./data";
import { featuredProjects, workHistory } from "./resume";

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const employers = workHistory.map((role) => {
  const name = role.company.split(" · ")[0];
  return { ...role, name, slug: slugify(name) };
});

export const caseStudies = projects.map((project) => ({
  ...project,
  slug: slugify(project.name),
  summary: featuredProjects.find(({ num }) => num === project.num)?.summary ?? project.solution,
}));
