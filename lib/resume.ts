import { experience, projects } from "./data";

export const professionalTitle = "Software Engineer";

export const professionalSummary =
  "I build full-stack applications, backend APIs, and Shopify integrations. At DD Teck Ltd, I work on the seller portal and its product catalogue. I also build Flutter apps and prototype AI workflows.";

export const workHistory = experience.filter((role) => !role.current);

export const education = {
  degree: "BS in Software Engineering",
  university: "The Superior University",
  dates: "2020–2024",
};

export const skillGroups = [
  { label: "Full stack", stack: "Next.js, React, Flutter, Dart" },
  { label: "Backend and data", stack: "Node.js, REST APIs, PostgreSQL, MongoDB, Firebase" },
  { label: "Commerce", stack: "Shopify, catalogue imports, SKU matching, product variants" },
  { label: "AI prototyping", stack: "OpenAI API, LangGraph, tool calling" },
];

const projectSummaries: Record<string, string> = {
  "01": "A field-team CRM for client records, task workflows, and document handling.",
  "02": "Invoicing with PDF and ZIP exports and subscription tiers powered by RevenueCat.",
  "03": "Campaign sending with custom domains and delivery tracking on Node.js and AWS SES.",
};

export const featuredProjects = projects
  .filter((project) => project.num in projectSummaries)
  .map(({ num, name }) => ({ num, name, summary: projectSummaries[num] }));
