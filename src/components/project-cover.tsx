import type { Project } from "@/data/projects";

/**
 * Portada de proyecto.
 * - Con capturas del demo: marco de navegador con la captura de escritorio y un teléfono encima.
 *   Motion (anime.js) recorre la captura al pasar el mouse, o una vez al aparecer en pantallas táctiles.
 * - Sin capturas: monograma sobre grilla, con el zorro de marca de agua.
 */
export function ProjectCover({
  project,
  large = false,
  decorative = true,
}: {
  project: Project;
  large?: boolean;
  /** En las tarjetas la portada es decorativa (el título ya enlaza). En la página del caso, no. */
  decorative?: boolean;
}) {
  const aspect = large ? "aspect-[16/7]" : "aspect-[16/9]";
  const preview = project.preview;

  if (!preview) {
    return (
      <div aria-hidden="true" className={`relative overflow-hidden rounded-lg border border-line bg-surface-2 ${aspect}`}>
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

  const host = project.demo ? new URL(project.demo).host : project.slug;

  return (
    <div
      data-preview
      aria-hidden={decorative ? "true" : undefined}
      className={`relative overflow-hidden rounded-lg border border-line bg-surface-2 ${aspect}`}
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -top-1/4 left-1/2 h-3/4 w-3/4 -translate-x-1/2 rounded-full bg-[var(--glow)] blur-3xl" />

      {/* Ventana de navegador con la captura larga de escritorio. */}
      <div
        data-preview-frame
        className={`pointer-events-none absolute top-[9%] -bottom-[3%] left-[6%] flex flex-col overflow-hidden rounded-t-lg border border-line bg-bg shadow-[0_20px_50px_-12px_rgb(0_0_0/0.45)] ${
          preview.mobile ? "right-[17%]" : "right-[6%]"
        }`}
      >
        <div className="flex h-6 shrink-0 items-center gap-1.5 border-b border-line bg-surface px-2.5">
          <span className="size-2 shrink-0 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2 shrink-0 rounded-full bg-[#febc2e]/80" />
          <span className="size-2 shrink-0 rounded-full bg-[#28c840]/80" />
          <span className="ml-2 min-w-0 flex-1 truncate rounded bg-surface-2 px-2 py-0.5 font-mono text-[10px] leading-none text-fg-muted">
            {host}
          </span>
        </div>
        <div data-preview-viewport className="relative min-h-0 flex-1 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-preview-shot
            src={preview.desktop.src}
            width={preview.desktop.width}
            height={preview.desktop.height}
            alt={decorative ? "" : preview.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-x-0 top-0 h-auto w-full max-w-none"
          />
        </div>
      </div>

      {/* Teléfono con la vista móvil. */}
      {preview.mobile && (
        <div
          data-preview-phone
          className={`pointer-events-none absolute right-[4%] -bottom-[10%] aspect-[390/770] rounded-[14px] border border-line bg-navy p-[3px] shadow-[0_20px_40px_-10px_rgb(0_0_0/0.55)] ${
            large ? "w-[15%]" : "w-[21%]"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview.mobile.src}
            width={preview.mobile.width}
            height={preview.mobile.height}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full rounded-[11px] object-cover object-top"
          />
        </div>
      )}
    </div>
  );
}
