import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <p className="font-display text-lg font-bold">
          <span className="text-fg-muted">For</span>
          <span className="text-link">Kode</span>
          <span className="ml-0.5 font-mono text-xs text-accent">&lt;/&gt;</span>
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
