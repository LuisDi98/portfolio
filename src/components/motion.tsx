"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  animate,
  createAnimatable,
  createScope,
  createTimeline,
  scrambleText,
  stagger,
  type JSAnimation,
} from "animejs";

/**
 * Movimiento del sitio con anime.js.
 *
 * Reglas (principio 6 de la marca: movimiento con propósito):
 * - El contenido es visible sin JavaScript. El script del <head> agrega la clase `motion` solo si el
 *   usuario no pidió movimiento reducido; esa clase es la que oculta lo que luego se anima.
 * - Solo se animan transform, opacity y clip-path, para no forzar recálculos de layout.
 * - Ninguna capa animada recibe toques: las decorativas llevan pointer-events: none.
 * - Si cambia la preferencia de movimiento reducido, el scope se revierte y todo queda estático.
 */

declare global {
  interface Window {
    __fkMotion?: boolean;
  }
}

const EASE = "out(4)";
const HIDDEN = ":not([data-shown])";

function motionOn() {
  return document.documentElement.classList.contains("motion");
}

function markShown(els: Element[]) {
  els.forEach((el) => el.setAttribute("data-shown", ""));
}

/** Escribe un texto tipo código ("<proyectos />") como si se tecleara. Usa textContent: nunca HTML. */
function typeCode(el: Element, delay = 0) {
  return animate(el, {
    textContent: scrambleText({ override: "", cursor: "_", chars: "a-z<>/", settleDuration: 180, revealRate: 45 }),
    delay,
  });
}

/** Entrada del hero: etiqueta tecleada, titular palabra por palabra, subrayado, botones y zorro. */
function heroIntro(hero: HTMLElement) {
  const q = (sel: string) => Array.from(hero.querySelectorAll<HTMLElement>(sel));
  const tag = q("[data-hero-tag]");
  const words = q("[data-word]");
  const fades = q("[data-hero-fade]");
  const underline = q("[data-hero-underline]");
  const fox = q("[data-hero-fox]");
  const circuit = q("[data-hero-circuit]");

  const tl = createTimeline({ defaults: { ease: EASE, duration: 900 } });
  if (fox.length) tl.add(fox, { opacity: [0, 1], scale: [0.86, 1], duration: 1300 }, 0);
  if (tag.length) tl.add(tag, { opacity: [0, 1], duration: 200 }, 0).add(tag, { textContent: scrambleText({ override: "", cursor: "_", chars: "a-z<>/", settleDuration: 200, revealRate: 40 }) }, 0);
  if (words.length) tl.add(words, { y: ["110%", "0%"], delay: stagger(45) }, 150);
  if (underline.length) tl.add(underline, { scaleX: [0, 1], duration: 700, ease: "inOut(3)" }, 650);
  if (fades.length) tl.add(fades, { opacity: [0, 1], y: [16, 0], delay: stagger(90) }, 450);
  if (circuit.length) tl.add(circuit, { clipPath: ["inset(-6px 100% -6px 0%)", "inset(-6px -5% -6px 0%)"], duration: 1200, ease: "inOut(3)" }, 700);
  tl.then(() => markShown([...tag, ...words, ...fades, ...underline, ...fox, ...circuit]));
  return tl;
}

/** Aparición al entrar en pantalla. Agrupa lo que entra en el mismo cuadro para escalonarlo. */
function revealBatch(els: HTMLElement[]) {
  if (!els.length) return;
  markShown(els);
  animate(els, { opacity: [0, 1], y: [24, 0], duration: 800, ease: EASE, delay: stagger(80) });

  els.forEach((el, i) => {
    const base = i * 80;
    // Etiquetas de sección: se teclean.
    if (el.matches("[data-scramble]")) typeCode(el, base + 100);
    el.querySelectorAll("[data-scramble]").forEach((s) => typeCode(s, base + 100));
    // Píldoras, chips y botones internos: entran en cascada.
    const pops = Array.from(el.querySelectorAll<HTMLElement>(`[data-pop]${HIDDEN}`));
    if (pops.length) {
      markShown(pops);
      animate(pops, { opacity: [0, 1], scale: [0.85, 1], duration: 500, ease: "outBack(1.6)", delay: stagger(35, { start: base + 250 }) });
    }
    // Portadas con capturas: la ventana sube y el teléfono entra con un leve giro.
    el.querySelectorAll("[data-preview-frame]").forEach((f) =>
      animate(f, { y: [48, 0], opacity: [0, 1], duration: 900, ease: EASE, delay: base + 150 }),
    );
    el.querySelectorAll("[data-preview-phone]").forEach((ph) =>
      animate(ph, { y: [70, 0], rotate: [10, 0], opacity: [0, 1], duration: 1000, ease: "outBack(1.3)", delay: base + 320 }),
    );
    // Líneas de circuito: se dibujan hasta el punto.
    const draws = el.matches("[data-draw]") ? [el] : Array.from(el.querySelectorAll<HTMLElement>("[data-draw]"));
    if (draws.length) {
      markShown(draws);
      animate(draws, { clipPath: ["inset(-6px 100% -6px 0%)", "inset(-6px -5% -6px 0%)"], duration: 1100, ease: "inOut(3)", delay: base + 200 });
    }
  });
}

/** Distancia que la captura larga puede recorrer dentro de su ventana. */
function previewParts(preview: Element) {
  const shot = preview.querySelector<HTMLElement>("[data-preview-shot]");
  const viewport = preview.querySelector<HTMLElement>("[data-preview-viewport]");
  const phone = preview.querySelector<HTMLElement>("[data-preview-phone]");
  const distance = () => (shot && viewport ? Math.max(0, shot.offsetHeight - viewport.clientHeight) : 0);
  // Unos 4 ms por píxel: lento para leerse, sin hacerse eterno.
  const duration = (d: number) => Math.min(4500, Math.max(1200, d * 4));
  return { shot, phone, distance, duration };
}

/** Animaciones en bucle que solo corren mientras se ven (ahorra batería en móvil). */
function pauseOffscreen(pairs: [Element, JSAnimation][]) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const anim = pairs.find(([el]) => el === e.target)?.[1];
      if (!anim) continue;
      if (e.isIntersecting) anim.play();
      else anim.pause();
    }
  });
  pairs.forEach(([el]) => io.observe(el));
  return () => io.disconnect();
}

export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    window.__fkMotion = true;

    const scope = createScope({
      mediaQueries: {
        reduce: "(prefers-reduced-motion: reduce)",
        fine: "(hover: hover) and (pointer: fine)",
        touch: "(hover: none)",
      },
    }).add((self) => {
      const cleanups: (() => void)[] = [];
      if (!self || self.matches.reduce) {
        document.documentElement.classList.remove("motion");
        return;
      }
      const entrances = motionOn();

      // 1. Hero
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      if (hero && entrances) heroIntro(hero);

      // 2. Zorro del hero: flota en bucle y, con mouse, sigue el puntero con un leve paralaje.
      const foxFloat = document.querySelector("[data-fox-float]");
      const loops: [Element, JSAnimation][] = [];
      if (foxFloat) {
        loops.push([foxFloat, animate(foxFloat, { y: [0, -10], rotate: [0, -1.5], duration: 3200, ease: "inOutSine", loop: true, alternate: true })]);
      }
      const contactFox = document.querySelector("[data-contact-fox]");
      if (contactFox) {
        loops.push([contactFox, animate(contactFox, { rotate: [-6, 4], y: [0, -12], duration: 5200, ease: "inOutSine", loop: true, alternate: true })]);
      }
      if (loops.length) cleanups.push(pauseOffscreen(loops));

      const foxTilt = document.querySelector<HTMLElement>("[data-hero-fox-tilt]");
      if (foxTilt && self.matches.fine) {
        const tilt = createAnimatable(foxTilt, { x: 900, y: 900, rotate: 900, ease: "out(3)" });
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          tilt.x(nx * 24);
          tilt.y(ny * 16);
          tilt.rotate(nx * 6);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        cleanups.push(() => window.removeEventListener("pointermove", onMove));
      }

      // 3. Apariciones al hacer scroll.
      if (entrances) {
        const targets = [
          ...Array.from(document.querySelectorAll<HTMLElement>(`[data-reveal]${HIDDEN}`)),
          ...Array.from(document.querySelectorAll<HTMLElement>(`[data-reveal-group] > *${HIDDEN}`)),
          ...Array.from(document.querySelectorAll<HTMLElement>(`[data-draw]${HIDDEN}`)),
        ];
        const io = new IntersectionObserver(
          (entries) => {
            const batch = entries
              .filter((e) => e.isIntersecting && !e.target.hasAttribute("data-shown"))
              .map((e) => e.target as HTMLElement);
            batch.forEach((el) => io.unobserve(el));
            revealBatch(batch);
          },
          { rootMargin: "0px 0px -8% 0px", threshold: 0 },
        );
        targets.forEach((el) => io.observe(el));
        cleanups.push(() => io.disconnect());
      }

      // 4. Botones imán: se inclinan hacia el puntero (solo con mouse).
      if (self.matches.fine) {
        document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
          const m = createAnimatable(el, { x: 500, y: 500, ease: "out(3)" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            m.x((e.clientX - (r.left + r.width / 2)) * 0.25);
            m.y((e.clientY - (r.top + r.height / 2)) * 0.35);
          };
          const leave = () => {
            m.x(0);
            m.y(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          });
        });

        // 5. Tarjetas de proyecto: el zorro de la portada se asoma al pasar el mouse.
        document.querySelectorAll<HTMLElement>("[data-card]").forEach((card) => {
          const fox = card.querySelector<HTMLElement>("[data-card-fox]");
          if (!fox) return;
          const enter = () => animate(fox, { opacity: 0.18, rotate: -10, x: -10, y: -6, duration: 500, ease: EASE });
          const leave = () => animate(fox, { opacity: 0.07, rotate: 0, x: 0, y: 0, duration: 500, ease: EASE });
          card.addEventListener("pointerenter", enter);
          card.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            card.removeEventListener("pointerenter", enter);
            card.removeEventListener("pointerleave", leave);
          });
        });
      }

      // 6. Portadas con capturas del demo.
      const previews = Array.from(document.querySelectorAll<HTMLElement>("[data-preview]"));
      if (previews.length && self.matches.fine) {
        // Con mouse: al pasar por encima, la captura recorre la página; el teléfono sigue al puntero.
        previews.forEach((preview) => {
          const host = preview.closest<HTMLElement>("[data-card]") ?? preview;
          const { shot, phone, distance, duration } = previewParts(preview);
          if (!shot) return;
          const tilt = phone ? createAnimatable(phone, { x: 700, y: 700, rotate: 700, ease: "out(3)" }) : null;
          const enter = () => {
            const d = distance();
            if (d > 8) animate(shot, { y: -d, duration: duration(d), ease: "inOutSine" });
          };
          const move = (e: PointerEvent) => {
            if (!tilt) return;
            const r = host.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            tilt.x(nx * -14);
            tilt.y(ny * -10 - 6);
            tilt.rotate(nx * 5);
          };
          const leave = () => {
            animate(shot, { y: 0, duration: 800, ease: EASE });
            if (tilt) {
              tilt.x(0);
              tilt.y(0);
              tilt.rotate(0);
            }
          };
          host.addEventListener("pointerenter", enter);
          host.addEventListener("pointermove", move);
          host.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            host.removeEventListener("pointerenter", enter);
            host.removeEventListener("pointermove", move);
            host.removeEventListener("pointerleave", leave);
          });
        });
      } else if (previews.length && self.matches.touch) {
        // En pantallas táctiles no hay hover: la captura se recorre una vez cuando la portada se ve completa.
        const io = new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (!e.isIntersecting) continue;
              io.unobserve(e.target);
              const { shot, distance, duration } = previewParts(e.target);
              const d = distance();
              if (!shot || d <= 8) continue;
              createTimeline({ defaults: { ease: "inOutSine" } })
                .add(shot, { y: -d, duration: duration(d) * 1.2, delay: 700 })
                .add(shot, { y: 0, duration: 900, ease: EASE }, "+=700");
            }
          },
          { threshold: 0.75 },
        );
        previews.forEach((p) => io.observe(p));
        cleanups.push(() => io.disconnect());
      }

      return () => cleanups.forEach((fn) => fn());
    });

    return () => {
      scope.revert();
    };
  }, [pathname]);

  return null;
}

/** Para componentes que animan por su cuenta (filtro, paleta, tema). */
export function reducedMotion() {
  return typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

