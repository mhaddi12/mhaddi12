import { experience, projects } from "./data";

export const professionalTitle = "Software Engineer";

export const professionalSummary =
  "I build backend systems, Shopify integrations and applied AI tools. At DD Teck Ltd, I work on the wholesale seller portal, including catalogue imports, ordering and payments. I also build Flutter apps.";

export const workHistory = experience.filter((role) => !role.current);

export const education = {
  degree: "BS in Software Engineering",
  university: "The Superior University",
  dates: "2020–2024",
};

export const skillGroups = [
  { label: "Backend and data", stack: "Node.js, REST APIs, PostgreSQL, MongoDB, Firebase" },
  { label: "Shopify integrations", stack: "Catalogue imports, SKU matching, pricing, product variants" },
  { label: "Applied AI", stack: "OpenAI API, LangGraph, tool calling, chatbot testing" },
  { label: "Web and mobile", stack: "Next.js, React, Flutter, Dart" },
];

const projectSummaries: Record<string, string> = {
  "07": "Wholesale seller portal with Shopify catalogue imports, PostgreSQL, and order and payment workflows.",
  "01": "A field-team CRM for client records, task workflows, and document handling.",
  "03": "Campaign sending with custom domains and delivery tracking on Node.js and AWS SES.",
};

export const featuredProjects = projects
  .filter((project) => project.num in projectSummaries)
  .map(({ num, name }) => ({ num, name, summary: projectSummaries[num] }));
