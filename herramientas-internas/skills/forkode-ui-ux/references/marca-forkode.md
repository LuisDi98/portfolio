# Marca Forkode

Perfil por defecto para proyectos de Forkode (portafolio, demos propias, BuscaChozas). Para un cliente con marca propia, usá `perfil-de-marca.md`.

Eslogan: «Innovación fresca, resultados profesionales». Estilo: ingeniería precisa.

## Paleta y contraste

Contraste medido con la fórmula de WCAG. AA pide 4.5:1 para texto normal y 3:1 para texto grande (24 px o más) e íconos.

| Color | Hex | En modo oscuro | Sobre navy | En modo claro | Sobre blanco |
|---|---|---|---|---|---|
| Navy | #0e1d29 | Fondo base | n/a | Texto principal | 17.1:1 |
| Azul | #1172a1 | Botón principal con texto blanco (5.3:1); como texto solo 24 px o más | 3.2:1 | Enlaces y botón principal | 5.3:1 |
| Cyan | #02c2e2 | Acento: foco, selección, lo activo, detalles «</>» | 8.0:1 | Solo decorativo, nunca texto | 2.1:1 |
| Gris | #c1c2c3 | Texto secundario y metadatos | 9.6:1 | Bordes y separadores, nunca texto | 1.8:1 |
| Blanco | #ffffff | Texto principal | 17.1:1 | Fondo base | n/a |

Reglas que salen de los números:

- Nunca cyan sobre azul (2.5:1) ni gris sobre azul (3.0:1).
- El azul como texto sobre navy solo en títulos de 24 px o más.
- En claro, el texto secundario es un gris azulado oscuro (#3b4b58 en el portafolio, #425466 en BuscaChozas), no el gris del kit.
- Tonos de superficie derivados del navy (no están en el kit): #13263a, #1a3349.
- El cyan es escaso a propósito: un elemento cyan dominante por pantalla como máximo. Nunca como brillo, halo o degradado.
- Colores de estado (peligro, aviso, bien) quedan para estado. No se usan de adorno.

## Letras

- **IBM Plex Sans** para títulos, en seminegrita o negrita, igual que el logotipo. También para precios, cifras y nombres propios importantes, con números tabulares (`font-variant-numeric: tabular-nums`).
- **Inter** para texto de lectura, 16 a 18 px, altura de línea 1.6.
- **IBM Plex Mono** para etiquetas técnicas, stack y fragmentos de código.
- Cargar con `next/font` para que no salten al cargar.

Varias listas de "AI slop" nombran Inter. Aquí se queda porque es del kit; lo que la vuelve genérica es usarla para todo. Con Plex con más peso en títulos y cifras, la combinación se lee como Forkode.

## Recursos propios

Son lo que ninguna plantilla tiene. Usalos en vez de adornos genéricos.

- **El zorro** (isotipo cyan o blanco): favicon, carga, marca de agua.
- **El «</>»** del logotipo: etiquetas de sección como «<proyectos />», en Plex Mono y cyan.
- **El corte de color del logotipo:** «For» en gris, «Kode» en azul. En títulos, una sola palabra clave en color.
- **La línea de circuito:** trazo fino de 1 px que termina en un punto de 8 px, como los bigotes del zorro. Separa secciones y conecta pasos. Reemplaza degradados y halos.
- **Grilla fina tipo plano técnico** de fondo, enmascarada, solo en el hero del portafolio.

```css
.circuit { position: relative; height: 1px;
  background: linear-gradient(90deg, transparent, var(--line) 20%, var(--accent) 100%); }
.circuit::after { content: ""; position: absolute; right: -4px; top: -3.5px;
  width: 8px; height: 8px; border-radius: 999px; background: var(--accent); }
```

## Logos

| Pieza | Dónde va |
|---|---|
| Logo_Texto (modo oscuro o claro) | Barra de navegación |
| Logo_Full_Oscuro | Hero y página Sobre |
| Logo_Eslogan | Pie de página |
| Isotipo_Cyan | Favicon, ícono de app, carga |
| Isotipo_Blanco | Marca de agua sobre azul |
| Logo_Circular | Imágenes para redes y avatar |

SVG siempre que exista; PNG solo para redes.

## Los 8 principios de Forkode

1. **Marca primero, plantilla nunca.** El zorro, el «</>» y el corte de color del logotipo son los recursos visuales. Nada de ilustraciones de stock.
2. **El código como motivo.** Etiquetas de sección con la forma «</>», en IBM Plex Mono y cyan.
3. **Un título, una palabra en color.** Como en el logo, cada título destaca una sola palabra clave en azul o cyan.
4. **Líneas de circuito.** La línea fina con punto final conecta pasos y separa secciones.
5. **Oscuro con profundidad.** Fondo navy con paneles en tonos navy más claros, bordes finos en gris al 10 a 20 % de opacidad. Si hay un brillo cyan, solo en el elemento activo.
6. **Movimiento con propósito.** Entradas suaves de 150 a 250 ms; con movimiento reducido, todo estático.
7. **Accesible sin excepciones.** Contraste AA, foco visible en cyan de 2 px, teclado completo, texto alternativo.
8. **Contenido antes que adorno.** Primero qué resuelve y para quién; los efectos acompañan.

## Tokens

```css
:root {
  --navy: #0e1d29; --brand: #1172a1; --accent: #02c2e2; --muted: #c1c2c3;
}
@theme inline {
  --font-display: var(--font-plex-sans), ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-plex-mono), ui-monospace, monospace;
}
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
```

## Voz

Español de Costa Rica con voseo («Marcá», «Podés», «Escribinos»). «Ustedes» para hablarle a un grupo. Directo, sin exclamaciones ni emojis en la interfaz.
