import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { ProjectFilter } from "@/components/project-filter";
import { SectionLabel } from "@/components/section-label";
import { allStacks, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Proyectos: demos en Next.js, dashboards y apps web",
  description:
    "Todos los proyectos de ForKode, un estudio de desarrollo web y diseño UI/UX en Costa Rica, con su demo en vivo y su código en GitHub.",
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects", title: "Proyectos de ForKode", type: "website", locale: "es_CR", siteName: "ForKode" },
};

export const revalidate = 86400;

export default function ProjectsPage() {
  const items = projects.map((p) => ({
    slug: p.slug,
    stack: p.stack,
    node: <ProjectCard project={p} className="h-full" />,
  }));

  return (
    <section className="mx-auto max-w-6xl px-5 pt-16">
      <SectionLabel>proyectos</SectionLabel>
      <h1 className="mt-3 text-4xl font-bold md:text-5xl">
        Todos los <span className="text-accent">proyectos</span>
      </h1>
      <p className="mt-4 max-w-2xl text-fg-muted">
        Cada proyecto tiene su demo cuando existe y su código en GitHub. Filtrá por tecnología para encontrar lo que buscás.
      </p>
      <ProjectFilter stacks={allStacks} items={items} />
    </section>
  );
}
