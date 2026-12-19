"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";
import { reducedMotion } from "./motion";
import { MoonIcon, SunIcon } from "./icons";

export function ThemeToggle() {
  const [light, setLight] = useState(false);
  const iconRef = useRef<HTMLSpanElement>(null);
  const toggled = useRef(false);

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
  }, []);

  // El ícono gira al cambiar de tema, como un sol que sale o una luna que entra.
  useEffect(() => {
    if (!toggled.current || !iconRef.current || reducedMotion()) return;
    animate(iconRef.current, { rotate: [-90, 0], scale: [0.5, 1], opacity: [0, 1], duration: 450, ease: "outBack(1.8)" });
  }, [light]);

  function toggle() {
    toggled.current = true;
    const next = !light;
    setLight(next);
    if (next) document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Cambiar a modo oscuro" : "Cambiar a modo claro"}
      className="grid size-9 place-items-center rounded-md border border-line text-fg-muted transition-colors hover:text-fg"
    >
      <span ref={iconRef} className="grid place-items-center">
        {light ? <MoonIcon className="size-4" /> : <SunIcon className="size-4" />}
      </span>
    </button>
  );
}
