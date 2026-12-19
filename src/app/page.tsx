import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { SectionLabel } from "@/components/section-label";
import { GitHubIcon } from "@/components/icons";
import { featuredProjects, projects } from "@/data/projects";
import { site } from "@/data/site";

export const revalidate = 86400;

export default function Home() {
  const others = projects.filter((p) => !p.featured);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-grid absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-20 pb-24 md:grid-cols-[1.3fr_1fr] md:pt-28">
          <div className="flex flex-col gap-6">
            <p className="rise font-mono text-sm text-link">&lt;hola mundo /&gt;</p>
            <h1 className="rise rise-1 text-4xl font-bold sm:text-5xl md:text-6xl">
              Diseñamos interfaces claras y las llevamos a <span className="text-accent">producción</span>.
            </h1>
            <p className="rise rise-2 max-w-xl text-lg text-fg-muted">
              {site.name} es un estudio fullstack con foco en UI/UX. {site.slogan}.
            </p>
            <div className="rise rise-3 flex flex-wrap gap-3">
              <Link
                href="/#proyectos"
                className="rounded-md bg-brand px-5 py-3 font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                Ver proyectos
              </Link>
              <a
                href={site.links.githubOrg}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 font-semibold transition-colors hover:border-accent"
              >
                <GitHubIcon className="size-5" /> GitHub
              </a>
            </div>
          </div>
          <div className="mx-auto w-56 sm:w-72 md:w-full md:max-w-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/isotipo-cyan.svg" alt="Zorro de ForKode" className="fox-in w-full" />
          </div>
        </div>
        <div className="circuit mx-auto max-w-6xl" aria-hidden="true" />
      </section>

      {/* Proyectos destacados: grilla bento */}
      <section id="proyectos" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-24">
        <SectionLabel>proyectos</SectionLabel>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold md:text-4xl">
            Trabajo <span className="text-accent">destacado</span>
          </h2>
          <Link href="/projects" className="text-sm font-semibold text-link hover:underline">
            Ver todos los proyectos →
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-6">
          {featuredProjects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} className={i === 0 || i === 3 ? "md:col-span-4" : "md:col-span-2"} />
          ))}
        </div>

        {others.length > 0 && (
          <div className="mt-12">
            <h3 className="font-mono text-sm text-fg-muted">Más proyectos</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="block h-full rounded-lg border border-line bg-surface p-4 transition-colors hover:border-accent/60"
                  >
                    <span className="font-semibold">{p.title}</span>
                    <span className="mt-1 block text-sm text-fg-muted">{p.tagline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Stack */}
      <section id="stack" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-28">
        <SectionLabel>stack</SectionLabel>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          De la interfaz a la <span className="text-accent">base de datos</span>
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(site.stack).map(([group, items]) => (
            <div key={group} className="rounded-xl border border-line bg-surface p-5">
              <h3 className="font-mono text-sm text-link">{group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((s) => (
                  <li key={s} className="rounded-md bg-surface-2 px-2.5 py-1 text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-28">
        <SectionLabel>sobre</SectionLabel>
        <div className="mt-3 grid items-center gap-10 md:grid-cols-[1fr_1.4fr]">
          <div className="rounded-xl border border-line bg-surface p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-full-oscuro.svg" alt="ForKode" className="only-dark mx-auto w-48" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/isotipo-cyan.svg" alt="ForKode" className="only-light mx-auto w-40" />
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold md:text-4xl">
              Un estudio que <span className="text-accent">diseña</span> y construye
            </h2>
            <p className="text-fg-muted">{site.description}</p>
            <p className="text-fg-muted">
              Lo dirige {site.founder.name}, {site.founder.role.toLowerCase()}. Trabajamos de punta a punta: producto,
              interfaz, API, base de datos y despliegue.
            </p>
            <div className="circuit mt-2 w-40" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-28">
        <div className="relative overflow-hidden rounded-2xl border border-line bg-brand px-8 py-14 text-white md:px-14">
          <div className="absolute -right-10 -bottom-16 w-72 opacity-15" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/isotipo-blanco.svg" alt="" className="w-full" />
          </div>
          <p className="font-mono text-sm text-white/90">&lt;contacto /&gt;</p>
          <h2 className="mt-3 max-w-xl text-3xl font-bold md:text-4xl">¿Tenés un proyecto en mente?</h2>
          <p className="mt-3 max-w-xl text-white/90">Contanos qué querés construir y te respondemos con una propuesta.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {site.links.email && (
              <a href={`mailto:${site.links.email}`} className="rounded-md bg-white px-5 py-3 font-semibold text-navy">
                Escribinos
              </a>
            )}
            {site.links.linkedin && (
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-white/60 px-5 py-3 font-semibold text-white"
              >
                LinkedIn
              </a>
            )}
            <a
              href={site.links.githubOrg}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/60 px-5 py-3 font-semibold text-white"
            >
              <GitHubIcon className="size-5" /> GitHub
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
