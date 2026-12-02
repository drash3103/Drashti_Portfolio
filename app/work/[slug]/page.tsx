import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { featuredProjects } from "@/content/projects";
import { CaseStudyView } from "@/components/CaseStudyView";

export function generateStaticParams() {
  return featuredProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.slug === slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = featuredProjects.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = featuredProjects[idx];
  const nextProject = featuredProjects[(idx + 1) % featuredProjects.length];

  return <CaseStudyView project={project} nextProject={nextProject} />;
}
