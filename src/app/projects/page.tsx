import type { Metadata } from "next";
import { ProjectIndex } from "@/components/projects/project-pages";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Our Projects | Garg Imperial Realty",
  description: "Explore the Garg Imperial collection of considered residential concepts and distinctive addresses.",
};

export default function ProjectsPage() {
  return <ProjectIndex projects={projects} />;
}
