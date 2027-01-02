import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/redesign/Pages";
import data from "@/lib/redesign-data.json";
import { pageMetadata } from "@/lib/redesign";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return data.projects.map(({slug}) => ({slug})); }
export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const project = data.projects.find(p => p.slug === slug);
  return project ? pageMetadata(project.searchTitle ?? project.name, project.summary, `/projects/${slug}`) : { title: "Project not found", robots: {index:false,follow:false} };
}
export default async function Page({params}: Props) {
  const {slug} = await params;
  const project = data.projects.find(p => p.slug === slug);
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
