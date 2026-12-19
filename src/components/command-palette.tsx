"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import { reducedMotion } from "./motion";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

type Item = { id: string; label: string; group: string; href: string; external?: boolean };

const OPEN_EVENT = "forkode:open-palette";

function buildItems(): Item[] {
  const items: Item[] = [
    { id: "home", label: "Inicio", group: "Ir a", href: "/" },
    { id: "proyectos", label: "Proyectos destacados", group: "Ir a", href: "/#proyectos" },
    { id: "todos", label: "Todos los proyectos", group: "Ir a", href: "/projects" },
    { id: "stack", label: "Stack", group: "Ir a", href: "/#stack" },
    { id: "sobre", label: "Sobre ForKode", group: "Ir a", href: "/#sobre" },
    { id: "contacto", label: "Contacto", group: "Ir a", href: "/#contacto" },
    ...projects.map((p) => ({
      id: `p-${p.slug}`,
      label: p.title,
      group: "Proyectos",
      href: `/projects/${p.slug}`,
    })),
    { id: "gh-org", label: "ForKode en GitHub", group: "Enlaces", href: site.links.githubOrg, external: true },
    {
      id: "gh-personal",
      label: `${site.founder.name} en GitHub`,
      group: "Enlaces",
      href: site.links.githubPersonal,
      external: true,
    },
  ];
  if (site.links.linkedin)
    items.push({ id: "in", label: "LinkedIn", group: "Enlaces", href: site.links.linkedin, external: true });
  return items;
}

export function PaletteButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="hidden h-9 items-center gap-2 rounded-md border border-line px-3 text-sm text-fg-muted transition-colors hover:text-fg sm:flex"
      aria-label="Abrir búsqueda rápida"
    >
      <span>Buscar</span>
      <kbd className="rounded border border-line px-1.5 font-mono text-xs">⌘K</kbd>
    </button>
  );
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const items = useMemo(buildItems, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    }
    function onOpen() {
      setOpen(true);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
      // Entrada: el fondo se oscurece y el panel cae apenas, con los resultados en cascada.
      if (!reducedMotion() && backdropRef.current && panelRef.current) {
        animate(backdropRef.current, { opacity: [0, 1], duration: 200, ease: "out(2)" });
        animate(panelRef.current, { opacity: [0, 1], y: [-12, 0], scale: [0.97, 1], duration: 380, ease: "out(4)" });
        const rows = panelRef.current.querySelectorAll("[role=option]");
        if (rows.length) animate(rows, { opacity: [0, 1], x: [-6, 0], duration: 300, ease: "out(3)", delay: stagger(18, { start: 80 }) });
      }
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  function go(item: Item) {
    setOpen(false);
    if (item.external) window.open(item.href, "_blank", "noopener,noreferrer");
    else router.push(item.href);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active]);
    }
  }

  if (!open) return null;

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex items-start justify-center bg-navy/70 px-4 pt-[15vh] backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Búsqueda rápida"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
        className="w-full max-w-lg overflow-hidden rounded-xl border border-line bg-surface shadow-2xl"
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar proyectos, secciones o enlaces"
          aria-label="Buscar"
          aria-controls="palette-results"
          aria-activedescendant={results[active] ? `opt-${results[active].id}` : undefined}
          className="w-full border-b border-line bg-transparent px-4 py-3.5 text-fg outline-none placeholder:text-fg-muted"
        />
        <ul id="palette-results" role="listbox" className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-fg-muted">Nada coincide con “{query}”.</li>}
          {results.map((item, i) => (
            <li
              key={item.id}
              id={`opt-${item.id}`}
              role="option"
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onClick={() => go(item)}
              className={`flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-sm ${
                i === active ? "bg-surface-2 text-fg" : "text-fg-muted"
              }`}
            >
              <span>{item.label}</span>
              <span className="font-mono text-xs text-fg-muted">{item.external ? "↗" : item.group}</span>
            </li>
          ))}
        </ul>
        <p className="border-t border-line px-4 py-2 font-mono text-xs text-fg-muted">↑ ↓ para moverte · Enter para abrir · Esc para cerrar</p>
      </div>
    </div>
  );
}
