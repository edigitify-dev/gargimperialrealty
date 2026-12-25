import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/projects/project-pages";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.id === slug);
  if (!project) return { title: "Project not found | Garg Imperial Realty" };
  return {
    title: `${project.name} | Garg Imperial Realty`,
    description: `${project.tagline} Explore the project vision, setting and highlights in ${project.location}.`,
    openGraph: { title: `${project.name} | Garg Imperial Realty`, description: project.tagline, images: [project.image] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex(item => item.id === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const related = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined;
  return <ProjectDetail project={project} related={related} />;
}
