import Link from "next/link";
import { site } from "@/data/site";
import { GitHubIcon } from "./icons";
import { ThemeToggle } from "./theme-toggle";
import { PaletteButton } from "./command-palette";

const links = [
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#stack", label: "Stack" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#contacto", label: "Contacto" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md">
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
        <Link href="/" aria-label="ForKode, inicio" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-texto-oscuro.svg" alt="" className="only-dark h-6 w-auto" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-texto-claro.svg" alt="" className="only-light h-6 w-auto" />
        </Link>
        <ul className="ml-auto hidden items-center gap-6 text-sm text-fg-muted md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="transition-colors hover:text-fg">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <PaletteButton />
          <a
            href={site.links.githubOrg}
            target="_blank"
            rel="noreferrer"
            aria-label="ForKode en GitHub"
            className="grid size-9 place-items-center rounded-md border border-line text-fg-muted transition-colors hover:text-fg"
          >
            <GitHubIcon className="size-4" />
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
