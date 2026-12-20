import type { Project } from "@/data/projects";
import { repoUrl } from "@/lib/github";
import { ArrowUpRight, GitHubIcon } from "./icons";

/** Los dos botones de cada proyecto. Si no hay demo, la tarjeta lo dice en vez de llevar a un error. */
export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.demo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md bg-brand px-3.5 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
        >
          Ver demo <ArrowUpRight className="size-4" />
          <span className="sr-only">de {project.title} (abre en otra pestaña)</span>
        </a>
      ) : (
        <span className="inline-flex items-center rounded-md border border-dashed border-line px-3.5 py-2 text-sm text-fg-muted">
          {project.demoStatus === "pending" ? "Demo en camino" : "Sin demo pública"}
        </span>
      )}
      {project.repo && (
        <a
          href={repoUrl(project.repo)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-line px-3.5 py-2 text-sm font-semibold text-fg transition-colors hover:border-accent"
        >
          <GitHubIcon className="size-4" /> Ver código
          <span className="sr-only">de {project.title} en GitHub (abre en otra pestaña)</span>
        </a>
      )}
      {project.extraRepos?.map((extra) => (
        <a
          key={extra.repo}
          href={repoUrl(extra.repo)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-line px-3.5 py-2 text-sm font-semibold text-fg transition-colors hover:border-accent"
        >
          <GitHubIcon className="size-4" /> {extra.label}
          <span className="sr-only">: código de {project.title} en GitHub (abre en otra pestaña)</span>
        </a>
      ))}
    </div>
  );
}
