"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "./icons";

export function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
  }, []);

  function toggle() {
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
      {light ? <MoonIcon className="size-4" /> : <SunIcon className="size-4" />}
    </button>
  );
}
