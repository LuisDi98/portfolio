import type { Project } from "@/data/projects";

/** Portada generada con la marca: monograma sobre grilla, con el zorro de marca de agua. */
export function ProjectCover({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-lg border border-line bg-surface-2 ${large ? "aspect-[16/7]" : "aspect-[16/9]"}`}
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -right-6 -bottom-8 w-2/5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/isotipo-cyan.svg" alt="" className="w-full opacity-[0.07]" data-card-fox />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={`font-display font-bold tracking-tight text-fg ${large ? "text-7xl" : "text-5xl"}`}>
          {project.monogram.slice(0, 1)}
          <span className="text-accent">{project.monogram.slice(1)}</span>
        </span>
      </div>
      <span className="absolute bottom-3 left-4 font-mono text-xs text-fg-muted">{project.year}</span>
    </div>
  );
}
