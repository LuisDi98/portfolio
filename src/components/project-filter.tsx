"use client";

import { useEffect, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import { reducedMotion } from "./motion";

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
  const gridRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // Al cambiar el filtro, las tarjetas que quedan entran en cascada.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const grid = gridRef.current;
    if (!grid || reducedMotion()) return;
    const cards = Array.from(grid.children) as HTMLElement[];
    cards.forEach((c) => c.setAttribute("data-shown", ""));
    const anim = animate(cards, { opacity: [0, 1], y: [14, 0], scale: [0.98, 1], duration: 500, ease: "out(3)", delay: stagger(50) });
    return () => {
      anim.cancel();
      cards.forEach((c) => {
        c.style.opacity = "";
        c.style.transform = "";
      });
    };
  }, [active]);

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
      <div ref={gridRef} className="mt-6 grid gap-5 md:grid-cols-2" data-reveal-group>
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
      className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors active:scale-95 ${
        pressed ? "border-accent bg-accent text-navy" : "border-line text-fg-muted hover:text-fg"
      }`}
    >
      {label}
    </button>
  );
}
