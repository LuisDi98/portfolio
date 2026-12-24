# Escala visual

## Valores por defecto

Si el proyecto no tiene escala, partí de `assets/tokens.css`.

| Qué | Variables | Valores | Uso |
|---|---|---|---|
| Letra | `--fs-xs` a `--fs-xl` | 12, 14, 16, 20, 28 px | Metadatos, texto secundario, texto, subtítulos y cifras, títulos y precios |
| Radio | `--r-control`, `--r-card` | 8 y 14 px | Botones, campos y chips; tarjetas y paneles |
| Radio especial | literales | `0`, `50%`, `999px` | Recto, círculos (avatar, punto), píldoras solo interactivas |
| Sombra | `--shadow`, `--shadow-float`, `--shadow-photo` | ver tokens.css | Lo que flota: panel de detalle, modal, bandeja; texto sobre foto |
| Anillo | `0 0 0 Npx <color>` | | Foco y selección; no cuenta como sombra |

`em` dentro de un componente está permitido (escala con su texto). `inherit` también.

Para BuscaChozas, la escala real es la de arriba y las pruebas viven en `src/lib/__tests__/design-scale.test.ts`.

## Movimiento

| Qué | Duración | Curva |
|---|---|---|
| Entrada de elementos | 150–250 ms | `cubic-bezier(0.2, 0.7, 0.2, 1)` |
| Salida | ≈170 ms | más rápida que la entrada |
| Modal | 200 ms, desde escala 0,95 | |
| Escalonado de listas | 40–50 ms entre elementos | |
| Cambio de foto | después de `img.decode()`, 12 px y opacidad desde 0,75 | |

Rebote solo para el gusto de una acción (favorito). Con `prefers-reduced-motion: reduce`, nada se mueve.

## Formato de `ui-guardas.json`

Va en la raíz del proyecto. Lo leen los dos scripts y las plantillas de prueba. Todas las claves son opcionales.

```json
{
  "voz": "voseo",
  "palabrasInternas": ["zona conexa", "margen flexible", "Orquestador", "Datos técnicos"],
  "ignorar": ["__tests__", "node_modules", ".next"],
  "escala": {
    "font-size": ["^var\\(--fs-(xs|sm|md|lg|xl)\\)$", "^[0-9.]+em$", "^inherit$"],
    "border-radius": ["^0$", "^50%$", "^999px$", "^var\\(--r-(control|card)\\)$"],
    "box-shadow": ["^none$", "^var\\(--shadow(-float|-photo)?\\)$", "^(inset )?0 0 0 [0-9.]+(px)? .+$"]
  },
  "degradadosPermitidos": 1
}
```

- `voz`: `voseo` activa la regla que busca imperativos en tuteo. `tuteo`, `usted` o `libre` la apagan.
- `palabrasInternas`: palabras del motor que nunca deben salir en pantalla. Se buscan sin distinguir mayúsculas.
- `ignorar`: partes de ruta que no se revisan.
- Sin `escala`, el script acepta cualquier variable de tamaño (`var(--fs-*)`, `var(--text-*)`), de radio (`var(--r-*)`, `var(--radius-*)`) o de sombra (`var(--shadow*)`), más `em`, `0`, `50%`, `999px` y anillos `0 0 0 Npx`. Un token es una decisión; un valor suelto no.
- `escala`: expresiones regulares de valores permitidos por propiedad. Reemplazan a las de por defecto para esa propiedad. Un valor con `!important` se revisa sin esa palabra.
- `degradadosPermitidos`: cuántos `linear-gradient` / `radial-gradient` se toleran (los funcionales, como la línea de circuito). Por defecto, 0.
