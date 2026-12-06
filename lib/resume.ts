import { experience, projects } from "./data";

export const professionalTitle = "Flutter Developer";

export const professionalSummary =
  "I build and ship Flutter apps for iOS and Android, from the interface and state management to subscriptions, integrations, and app store releases.";

export const workHistory = experience.filter((role) => !role.current);

export const education = {
  degree: "BS in Software Engineering",
  university: "The Superior University",
  dates: "2020–2024",
};

export const skillGroups = [
  { label: "Mobile", stack: "Flutter, Dart, iOS, Android, Riverpod" },
  { label: "Backend", stack: "Node.js, REST APIs, Firebase, MongoDB" },
  { label: "Integrations", stack: "RevenueCat, Agora, Google Maps, AWS SES" },
  { label: "Delivery", stack: "Git, GitHub, App Store Connect, Google Play Console" },
];

const projectSummaries: Record<string, string> = {
  "01": "A field-team CRM for client records, task workflows, and document handling.",
  "02": "Invoicing with PDF and ZIP exports and subscription tiers powered by RevenueCat.",
  "03": "Campaign sending with custom domains and delivery tracking on Node.js and AWS SES.",
};

export const featuredProjects = projects
  .filter((project) => project.num in projectSummaries)
  .map(({ num, name }) => ({ num, name, summary: projectSummaries[num] }));
