import type { Project } from "@/data/projects";
import { site } from "@/data/site";

/** Datos estructurados (schema.org) para que los buscadores entiendan el sitio. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // Se escapan los "<" para que el JSON no pueda cerrar la etiqueta script.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

const abs = (path: string) => new URL(path, site.url).toString();

export function organizationLd() {
  const founder = {
    "@type": "Person",
    "@id": abs("/#fundador"),
    name: site.founder.name,
    jobTitle: site.founder.role,
    sameAs: [site.links.linkedin, site.founder.github].filter(Boolean),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": abs("/#organizacion"),
        name: site.name,
        slogan: site.slogan,
        description: site.seoDescription,
        url: site.url,
        logo: abs("/brand/isotipo-cyan.svg"),
        email: site.links.email || undefined,
        areaServed: "CR",
        knowsAbout: ["Desarrollo web", "Diseño UI/UX", "Next.js", "React", "TypeScript"],
        founder: { "@id": abs("/#fundador") },
        sameAs: [site.links.githubOrg, site.links.linkedin].filter(Boolean),
      },
      founder,
      {
        "@type": "WebSite",
        "@id": abs("/#sitio"),
        name: site.name,
        url: site.url,
        inLanguage: "es",
        publisher: { "@id": abs("/#organizacion") },
      },
    ],
  };
}

export function projectLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": project.demo ? "SoftwareApplication" : "CreativeWork",
    name: project.title,
    headline: project.tagline,
    description: project.summary,
    url: abs(`/projects/${project.slug}`),
    inLanguage: "es",
    dateCreated: project.year,
    keywords: project.stack.join(", "),
    image: project.preview ? abs(project.preview.desktop.src) : undefined,
    ...(project.demo
      ? { applicationCategory: "WebApplication", operatingSystem: "Web", installUrl: project.demo, isAccessibleForFree: true }
      : {}),
    ...(project.repo ? { codeRepository: `https://github.com/${project.repo}` } : {}),
    author: { "@id": abs("/#organizacion") },
    creator: { "@id": abs("/#fundador") },
  };
}
