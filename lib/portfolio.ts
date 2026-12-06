import { projects } from "./data";
import { featuredProjects, workHistory } from "./resume";

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const employerLogos: Readonly<Partial<Record<string, string>>> = {
  "DD Teck Ltd": "/employers/ddteck.webp",
  Omnisoft: "/employers/omnisoft.webp",
  "Optima Geeks": "/employers/optima.webp",
  "Digixvalley LLC": "/employers/digixvalley.webp",
  BitLogicx: "/employers/bitlogicx.webp",
  XIIst: "/employers/xiist.webp",
};

export const employers = workHistory.map((role) => {
  const name = role.company.split(" · ")[0];
  return {
    ...role,
    name,
    // Keep the published employment anchor after correcting the company name.
    slug: name === "Digixvalley LLC" ? "digixvally-llc" : slugify(name),
    logo: employerLogos[name],
  };
});

export const caseStudies = projects.map((project) => ({
  ...project,
  slug: slugify(project.name),
  summary: featuredProjects.find(({ num }) => num === project.num)?.summary ?? project.solution,
}));
