import Link from "next/link";
import type { Project } from "@/data/projects";
import { formatPushed, getRepoStats } from "@/lib/github";
import { StarIcon } from "./icons";
import { ProjectCover } from "./project-cover";
import { ProjectLinks } from "./project-links";

export async function ProjectCard({ project, className = "" }: { project: Project; className?: string }) {
  const stats = project.repo ? await getRepoStats(project.repo) : null;

  return (
    <article
      data-card
      className={`group flex flex-col gap-4 rounded-xl border border-line bg-surface p-4 transition-[translate,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_0_40px_var(--glow)] ${className}`}
    >
      <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true">
        <ProjectCover project={project} />
      </Link>
      <div className="flex flex-1 flex-col gap-2">
        <h3 className="text-xl font-semibold">
          <Link href={`/projects/${project.slug}`} className="hover:text-link">
            {project.title}
          </Link>
        </h3>
        <p className="text-fg-muted">{project.tagline}</p>
        {project.demoNote && <p className="text-sm text-fg-muted italic">{project.demoNote}</p>}
        <ul className="mt-1 flex flex-wrap gap-1.5" aria-label="Tecnologías">
          {project.stack.map((s) => (
            <li key={s} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-fg-muted">
              {s}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ProjectLinks project={project} />
        {stats && (
          <p className="flex items-center gap-3 font-mono text-xs text-fg-muted">
            {stats.stars > 0 && (
              <span className="inline-flex items-center gap-1">
                <StarIcon className="size-3.5" />
                {stats.stars}
              </span>
            )}
            <span>Último push: {formatPushed(stats.pushedAt)}</span>
          </p>
        )}
      </div>
    </article>
  );
}
