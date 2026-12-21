import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCover } from "@/components/project-cover";
import { ProjectLinks } from "@/components/project-links";
import { SectionLabel } from "@/components/section-label";
import { getProject, projects } from "@/data/projects";
import { formatPushed, getRepoStats } from "@/lib/github";
import { JsonLd, projectLd } from "@/components/json-ld";

export const revalidate = 86400;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const description = clip(project.summary, 160);
  const url = `/projects/${project.slug}`;
  const title = `${project.title}: ${project.tagline.replace(/\.$/, "")}`;
  const images = project.preview
    ? [{ url: project.preview.desktop.src, width: project.preview.desktop.width, height: project.preview.desktop.height, alt: project.preview.alt }]
    : undefined;
  return {
    title,
    description,
    keywords: [...project.stack, "caso de estudio", "ForKode"],
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", locale: "es_CR", siteName: "ForKode", images },
    twitter: { card: "summary_large_image", title, description, images: images?.map((i) => i.url) },
  };
}

/** Corta un texto en la última palabra completa antes del límite. */
function clip(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const stats = project.repo ? await getRepoStats(project.repo) : null;
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto max-w-4xl px-5 pt-14">
      <JsonLd data={projectLd(project)} />
      <Link href="/projects" className="font-mono text-sm text-fg-muted hover:text-fg">
        ← Todos los proyectos
      </Link>
      <div className="mt-8">
        <SectionLabel>caso</SectionLabel>
        <h1 className="mt-3 text-4xl font-bold md:text-5xl">{project.title}</h1>
        <p className="mt-4 text-xl text-fg-muted">{project.tagline}</p>
      </div>

      <div className="mt-8" data-reveal>
        <ProjectCover project={project} large decorative={false} />
      </div>

      <dl className="mt-8 grid gap-6 rounded-xl border border-line bg-surface p-6 sm:grid-cols-3" data-reveal>
        <div>
          <dt className="font-mono text-xs text-fg-muted">Año</dt>
          <dd className="mt-1 font-semibold">{project.year}</dd>
        </div>
        {project.role && (
          <div>
            <dt className="font-mono text-xs text-fg-muted">Rol</dt>
            <dd className="mt-1 font-semibold">{project.role}</dd>
          </div>
        )}
        {stats && (
          <div>
            <dt className="font-mono text-xs text-fg-muted">Último push</dt>
            <dd className="mt-1 font-semibold">{formatPushed(stats.pushedAt)}</dd>
          </div>
        )}
        <div className="sm:col-span-3">
          <dt className="font-mono text-xs text-fg-muted">Stack</dt>
          <dd className="mt-2 flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <span key={s} className="rounded border border-line px-2 py-0.5 font-mono text-xs" data-pop>
                {s}
              </span>
            ))}
          </dd>
        </div>
      </dl>

      <div className="mt-8">
        <ProjectLinks project={project} />
        {project.demoNote && <p className="mt-3 text-sm text-fg-muted italic">{project.demoNote}</p>}
      </div>

      <section className="mt-14" data-reveal>
        <h2 className="text-2xl font-bold">Qué es</h2>
        <p className="mt-3 text-fg-muted">{project.summary}</p>
      </section>

      {project.caseStudy && (
        <>
          <section className="mt-10" data-reveal>
            <h2 className="text-2xl font-bold">Contexto</h2>
            <p className="mt-3 text-fg-muted">{project.caseStudy.context}</p>
          </section>
          <section className="mt-10">
            <h2 className="text-2xl font-bold">
              Qué <span className="text-accent">hace</span>
            </h2>
            <ol className="mt-6 flex flex-col gap-5" data-reveal-group>
              {project.caseStudy.features.map((f, i) => (
                <li key={f} className="flex gap-4">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-accent font-mono text-xs text-link">
                    {i + 1}
                  </span>
                  <span className="text-fg-muted">{f}</span>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}

      <div className="circuit mt-16" aria-hidden="true" data-draw />
      <Link
        href={`/projects/${next.slug}`}
        className="mt-6 flex items-center justify-between rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent/60"
      >
        <span>
          <span className="block font-mono text-xs text-fg-muted">Siguiente proyecto</span>
          <span className="mt-1 block text-lg font-semibold">{next.title}</span>
        </span>
        <span aria-hidden="true" className="text-2xl text-link">
          →
        </span>
      </Link>
    </article>
  );
}
