import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo-eslogan-negativo.svg" alt={`${site.name}: ${site.slogan}`} className="only-dark h-10 w-auto" />
        <p className="only-light font-display text-lg font-bold">
          For<span className="text-link">Kode</span>
          <span className="block font-sans text-sm font-normal text-fg-muted">{site.slogan}</span>
        </p>
        <ul className="flex flex-wrap gap-5 text-sm text-fg-muted">
          <li>
            <a href={site.links.githubOrg} target="_blank" rel="noreferrer" className="hover:text-fg">
              GitHub de ForKode
            </a>
          </li>
          <li>
            <a href={site.links.githubPersonal} target="_blank" rel="noreferrer" className="hover:text-fg">
              GitHub de {site.founder.name}
            </a>
          </li>
          <li className="font-mono">© {new Date().getFullYear()} ForKode</li>
        </ul>
      </div>
    </footer>
  );
}
