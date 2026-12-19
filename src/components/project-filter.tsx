"use client";

import { useState } from "react";

/** Filtro por tecnología. Recibe las tarjetas ya renderizadas en el servidor, junto con su stack. */
export function ProjectFilter({
  stacks,
  items,
}: {
  stacks: string[];
  items: { slug: string; stack: string[]; node: React.ReactNode }[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const visible = active ? items.filter((i) => i.stack.includes(active)) : items;

  return (
    <>
      <div role="group" aria-label="Filtrar por tecnología" className="mt-8 flex flex-wrap gap-2">
        <FilterChip label="Todos" pressed={active === null} onClick={() => setActive(null)} />
        {stacks.map((s) => (
          <FilterChip key={s} label={s} pressed={active === s} onClick={() => setActive(active === s ? null : s)} />
        ))}
      </div>
      <p className="mt-4 font-mono text-xs text-fg-muted" aria-live="polite">
        {visible.length} {visible.length === 1 ? "proyecto" : "proyectos"}
        {active ? ` con ${active}` : ""}
      </p>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {visible.map((i) => (
          <div key={i.slug}>{i.node}</div>
        ))}
      </div>
    </>
  );
}

function FilterChip({ label, pressed, onClick }: { label: string; pressed: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
        pressed ? "border-accent bg-accent text-navy" : "border-line text-fg-muted hover:text-fg"
      }`}
    >
      {label}
    </button>
  );
}
