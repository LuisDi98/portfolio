# Herramientas internas de Forkode

Cosas que usamos para trabajar y que no son parte del sitio. Next.js no las compila: la carpeta está excluida en `tsconfig.json`.

## skills/forkode-ui-ux

Skill de Claude con los principios de diseño UI/UX de Forkode y una lista para que una interfaz no se vea hecha con IA. Sale de lo aplicado en BuscaChozas en diciembre de 2026.

- `SKILL.md`: el flujo (construir, auditar, aplicar, blindar), los 12 principios y la lista anti-IA.
- `references/`: marca Forkode, plantilla de marca para clientes, catálogo de señales, redacción, escala, auditoría y fuentes.
- `scripts/`: dos revisores de Node sin dependencias.
- `assets/`: plantillas de prueba de Vitest, tokens y un `ui-guardas.json` de ejemplo.
- `evals/`: los 5 casos con los que se probó.

### Usarla

En Claude Code, copiá la carpeta a `~/.claude/skills/` (para todos tus proyectos) o a `.claude/skills/` de un repositorio. En claude.ai, subila desde donde manejás tus skills.

### Revisores

```bash
node herramientas-internas/skills/forkode-ui-ux/scripts/revisar-texto.mjs src
node herramientas-internas/skills/forkode-ui-ux/scripts/revisar-escala.mjs src --resumen
node --test herramientas-internas/skills/forkode-ui-ux/scripts/pruebas.test.mjs
```

`revisar-texto` busca restos de máquina, tuteo y palabras internas en el texto visible. `revisar-escala` cuenta tamaños de letra, radios, sombras y degradados y marca los que quedan fuera de la escala. Los dos leen `ui-guardas.json` en la raíz del proyecto si existe.
