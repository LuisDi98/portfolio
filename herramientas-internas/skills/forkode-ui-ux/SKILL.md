---
name: forkode-ui-ux
description: Principios de diseño UI/UX de Forkode y una lista para que una interfaz no se vea hecha con IA. Usala siempre que construyas, revises o corrijas una pantalla, componente, landing, dashboard o texto de interfaz (etiquetas, errores, estados vacíos) en un proyecto web, sobre todo Next.js, React y Tailwind. Usala también cuando pregunten qué tan IA, genérica o de plantilla se ve una página, pidan una auditoría UI/UX, quieran menos AI slop, o el trabajo sea de Forkode o de un cliente suyo (BuscaChozas, Lumen, el portafolio), aunque no digan la palabra diseño. En inglés, looks AI-generated, generic UI, UI/UX review, make it less templated. No es para detectar si un texto largo lo escribió una IA, ni para logos o identidad gráfica.
---

# Forkode UI/UX: diseño con criterio, sin cara de IA

## La idea de fondo

Un modelo de lenguaje repite el patrón más probable de lo que vio. Tailwind, shadcn y Lucide trajeron colores, radios, sombras e íconos de demostración; miles de proyectos los copiaron, y por eso el resultado "promedio" de una IA se reconoce de lejos. Lo que se lee como IA es lo que no tiene una razón propia del proyecto.

Por eso esta skill no es una lista de cosas prohibidas. Es una forma de trabajar: **cada decisión visible tiene que poder explicarse con algo del proyecto** (su marca, su gente, sus datos, su país). Si la única razón es "así venía", es un valor por defecto, y ahí está el problema.

Ningún rasgo prueba nada por sí solo. Lo que delata es la suma: un degradado más tarjetas de métricas más "HTTP 403" en pantalla más tuteo mezclado con voseo. En BuscaChozas, arreglar el texto primero bajó la nota de 7 a 4 de 10 con el menor esfuerzo.

## 1. Primero, la marca

Antes de diseñar o auditar, averiguá de quién es el proyecto y cuál es su marca. Buscá en este orden y quedate con lo primero que aparezca:

1. Un perfil de marca en el repositorio (`ui-guardas.json`, `BRAND.md`, `docs/brand*`).
2. Los tokens del CSS global (`globals.css`, `tailwind.config.*`, `@theme`): paleta, letras, radios.
3. Lo que diga el pedido o el chat sobre la marca.
4. Si el proyecto es de Forkode (portafolio, demos, BuscaChozas) y no hay otra marca, leé `references/marca-forkode.md`.
5. Si es de un cliente y no hay nada, no inventes una marca: armá una propuesta corta con `references/perfil-de-marca.md` y decilo.

**La marca gana sobre la lista anti-IA.** Varias listas de "AI slop" nombran el cyan sobre fondo oscuro, la letra Inter o el vidrio esmerilado. Si son parte de la marca, se quedan; lo que cambia es el uso. El cyan de Forkode queda como acento escaso (foco, selección, lo activo) y no como brillo; IBM Plex Sans gana presencia en títulos y cifras. Nunca reemplaces la paleta de un cliente por la de Forkode, ni al revés.

## 2. Elegí el modo

| El pedido suena a... | Modo | Qué entregás |
|---|---|---|
| "Hacé la tarjeta / la pantalla / el componente" | Construir | Código que ya cumple marca, escala, voz y una acción principal |
| "¿Qué tan IA se ve?", "revisá la UI", "auditoría" | Auditar | Nota de 1 a 10, rasgos con dónde aparecen, plan por fases |
| "Arreglá esto", "aplicá la fase 1" | Aplicar | Cambios por fase, verificados, con pruebas que los cuidan |
| "Que no vuelva", "blindalo", "agregá pruebas" | Blindar | Guardas automáticas adaptadas al repositorio |

Un pedido puede mezclar modos (auditar y después aplicar). Hacelos en ese orden.

### Construir

1. Leé la marca (sección 1) y los tokens que ya existen. Usá variables existentes en vez de valores sueltos; si no hay escala, partí de `assets/tokens.css`.
2. Antes de escribir código, decidí en una frase: qué es lo más importante de esta pantalla y cuál es su única acción principal.
3. Escribí los textos como los diría alguien del proyecto (sección 5), con datos reales o de ejemplo creíbles, no "Lorem ipsum" ni "John Doe".
4. Diseñá también los estados que no son el feliz: vacío, error, cargando, sin foto, sin datos. Escritos a mano y diciendo qué hacer.
5. Al terminar, pasá la lista anti-IA (sección 4) sobre lo que hiciste y corré `scripts/revisar-texto.mjs` y `scripts/revisar-escala.mjs` si el proyecto está en disco.
6. En tu respuesta, contá brevemente las decisiones con su razón ("un solo botón azul porque contactar es lo que se busca"). Eso es lo que separa una decisión de un valor por defecto.

### Auditar

Seguí `references/auditoria.md`. En corto:

1. Recorré la interfaz en computadora (≈1440 px) y celular (375 a 500 px). Si solo tenés código, leé componentes y CSS y decí que no la viste en vivo.
2. Corré los dos scripts para tener números: cuántos tamaños de letra, radios, sombras y degradados; cuántos restos de máquina.
3. Poné una nota de 1 a 10 de "qué tan IA se ve" y decí por qué en dos o tres rasgos, primero los de texto.
4. Para cada rasgo: qué es, dónde aparece (con el texto o el archivo exacto) y por qué se lee como IA.
5. Proponé un plan en tres fases: texto y datos crudos → jerarquía y composición → detalles visuales. Cada cambio con hoy, propuesta, prioridad, esfuerzo y el criterio técnico de por qué deja de leerse como IA. Citá fuentes de `references/fuentes.md` cuando aplique; no inventes fuentes.
6. Decí qué no cambia (marca y principios) y qué decisiones le tocan al dueño.
7. No toques los archivos auditados.
8. **Entregá en dos niveles.** La respuesta en el chat es corta, unas 300 palabras como máximo: la nota con sus dos o tres razones, lo que sí se siente propio, las tres primeras cosas que cambiarías y las decisiones que le tocan al dueño. El plan completo (todas las fases con sus tablas, el porqué de cada cambio y las fuentes) va aparte: en un documento si el entorno puede crearlo, o en un archivo `plan-auditoria.md`. Quien pide una auditoría casi siempre la lee en el celular; un muro de 4000 palabras repite el problema que estás señalando.

### Aplicar

1. Una fase por vez, empezando por el texto: es el salto más grande con el menor riesgo, y casi todo vive en la capa que convierte datos en texto (formateadores, `presentation.ts`, componentes de tarjeta y detalle).
2. Trabajá en una rama y con vista previa; producción cambia solo cuando el dueño lo dice.
3. No borres datos para esconder jerga: traducí en la capa de presentación y dejá el valor crudo en la base.
4. Después de cada cambio, mirá el resultado en los dos anchos. En BuscaChozas la revisión en vivo encontró tres errores que el plan no veía (una fila de filtros que no cabía, una etiqueta que tapaba un aviso, textos internos en el detalle).
5. Agregá o actualizá las guardas (modo Blindar) en la misma fase, para que lo arreglado no vuelva.

### Blindar

1. Copiá `assets/copy.test.template.tsx` y `assets/design-scale.test.template.ts` a la carpeta de pruebas del proyecto (en BuscaChozas, `src/lib/__tests__/`). Son pruebas de Vitest; si el proyecto usa otro corredor, adaptá la sintaxis.
2. Creá `ui-guardas.json` en la raíz con las palabras internas de ese proyecto, la voz y la escala (formato en `references/escala.md`).
3. Ajustá las listas a lo que el proyecto realmente usa. Una guarda que falla con código correcto se termina desactivando.
4. Corré las pruebas: deben fallar con el problema y pasar sin él. Si no podés correrlas, decilo.

## 3. Principios UI/UX

Cada principio trae su porqué, para que lo apliques también en casos que esta lista no prevé.

1. **Marca primero, plantilla nunca.** Los recursos propios (en Forkode: el zorro, el «</>», la línea de circuito) solo los tiene la marca; una ilustración de stock o un ícono de casa de librería lo tiene cualquiera.
2. **Una acción principal por pantalla y por tarjeta.** Con tres botones del mismo peso la vista no sabe adónde ir. Pirámide de botones: uno sólido, el resto con borde o como enlace.
3. **Decidí qué va primero.** Mostrar todo con el mismo peso es señal de que nadie decidió. Lo esencial a la vista; el resto detrás de "Más filtros" o un toque.
4. **Nada escondido sin aviso.** Plegar u ocultar solo es honesto si se cuenta lo oculto: «Más filtros (2 activos)», «73 fichas ocultas · Mostrarlas».
5. **Contenido antes que adorno.** La persona viene por el dato (el precio, la zona, el resultado). Los efectos acompañan y no tapan.
6. **Escala corta.** Cinco tamaños de letra, dos radios, sombra solo en lo que flota. Así cada diferencia significa algo. Valores en `references/escala.md`.
7. **Color con función.** Si todo brilla, nada destaca: un acento dominante por pantalla, para foco, selección y lo activo. Los colores de estado (peligro, aviso, bien) significan estado y nada más.
8. **Accesible sin excepciones.** Contraste AA o mejor, foco visible de 2 px, todo usable con teclado, texto alternativo, nada que dependa solo del color. Una mejora "menos IA" que baje la accesibilidad no es mejora.
9. **Movimiento con propósito.** Entradas de 150 a 250 ms, salidas más rápidas, escalonado corto (40–50 ms). Rebote solo para el gusto de una acción (el corazón de favorito). Con movimiento reducido, todo queda quieto.
10. **Esperá lo que vas a animar.** Animar una imagen antes de que esté descargada hace que la nueva aparezca de golpe. Primero `img.decode()` (y precargá las vecinas), después el movimiento.
11. **Nada se pierde en el celular.** Lo que existe en computadora existe en el celular, quizás plegado. Probá en los dos anchos después de cada cambio.
12. **Los datos internos no son para la persona.** Códigos HTTP, IDs, claves del motor y nombres de tablas son para el equipo. Si alguien los necesita, van en otro lugar o a un toque y en palabras, nunca crudos en la vista principal.

## 4. Lista anti-IA

Revisala en este orden: texto, composición, visual. El catálogo completo, con ejemplos reales y fuentes, está en `references/senales-ia.md`; leelo cuando audites o cuando dudes de un caso.

**Texto**
- Restos de máquina en pantalla: «HTTP 403», CLAVES_CON_GUION, fechas ISO (2026-12-07), IDs, valores `null`/`undefined`. → Decí qué pasó y qué hacer.
- Palabras del motor: nombres internos que la persona no usa («zona conexa», «margen flexible», «Orquestador»). → Traducilas en la capa de presentación.
- Dos formatos para lo mismo («₡375,000» y «₡375 000»). → Un solo formateador de fechas y montos.
- Voz que cambia (tuteo junto a voseo, usted junto a vos). → Una voz para todo el sitio.
- La misma advertencia en cada tarjeta. → El aviso una vez, pegado al dato que matiza.
- Dobles negaciones y frases encadenadas con punto y coma. → Una idea por frase.
- Lo mismo dicho cuatro veces con palabras distintas. → Una acción que nombra su destino: «Escribir en Casa506».
- Etiquetas de base de datos («Propietario / Anunciante», «votos»). → Palabras de persona.
- Puntajes sin explicación. → Uno visible, y que al tocarlo diga qué suma y qué resta.
- Explicar lo obvio. → Borrar la pista.

**Composición**
- Todo con el mismo peso. → Capas: lo principal a la vista.
- Plantilla de métricas: número grande, etiqueta chica, ícono en cuadrito, conteo animado. → Una línea de texto.
- Píldoras que no se pueden tocar. → La píldora solo para lo interactivo.
- Varios botones con peso de principal. → Uno sólido.
- Estados vacíos o fotos que faltan con un ícono genérico. → Texto escrito a mano con el siguiente paso.

**Visual**
- Degradados y brillo de acento de adorno. → Superficies planas y un recurso propio de la marca.
- Un ícono de librería antes de cada línea. → Íconos solo donde ayudan a escanear (cama, baño, alerta).
- Muchos tamaños de letra, radios o sombras. → La escala corta.
- Una sola letra sin carácter para todo. → Títulos, precios y nombres con la letra de marca y más peso, números tabulares.
- Hero de plantilla: etiqueta "eyebrow", palabra en cursiva de color, píldora arriba del título, grilla con halo. → Algo que solo tenga sentido para este proyecto.

## 5. Redacción de interfaz

El texto es lo que más delata y lo más barato de arreglar. Reglas:

- **Voz del proyecto.** Usá la que diga el perfil de marca. Para proyectos de Costa Rica, voseo siempre («Marcá», «Podés») y «ustedes» para hablarle a un grupo. No mezcles.
- **Un formateador** de fechas («7 dic 2026», «marzo de 2025») y montos («₡375 000» en es-CR) usado en todo, también en textos que llegan armados desde otro lado.
- **Una idea por frase.** Sin punto y coma, sin dobles negaciones, sin abreviaturas inventadas («mar-2025»).
- **Cada etiqueta con la cifra que la explica**: «Precaución alta» junto a «asaltos al doble del promedio».
- **Avisos pegados al dato**, una sola vez, no en cada tarjeta.
- **Nombres reales** en vez de genéricos: el portal, el barrio, la fuente.
- **Errores y vacíos** dicen qué pasó en palabras simples y qué se puede hacer, sin códigos.
- **Botones que nombran lo que pasa**: «Escribir en Casa506» en vez de «Contactar».

Ejemplos de antes y después en `references/redaccion.md`.

## 6. Escala visual

- Letra: 12, 14, 16, 20 y 28 px como variables (`--fs-xs` a `--fs-xl`). Unidades `em` relativas están bien dentro de un componente.
- Radios: dos, uno para controles (8 px) y otro para tarjetas (14 px), más círculos y píldoras para lo interactivo.
- Sombras: solo en lo que flota (modal, panel de detalle, bandeja, foto sobre foto). Lo demás, borde de 1 px. Los anillos de foco no cuentan como sombra.
- Degradados: ninguno de adorno. Uno funcional (un desvanecido para indicar que hay más) se justifica en un comentario.

Los números exactos y el formato de `ui-guardas.json` están en `references/escala.md`. Si el proyecto ya tiene una escala, respetala y solo eliminá los valores sueltos.

## 7. Guardas automáticas

Dos scripts de Node sin dependencias, para auditar y para vigilar:

```bash
node <skill>/scripts/revisar-texto.mjs <carpeta-de-componentes> [--config ui-guardas.json]
node <skill>/scripts/revisar-escala.mjs <archivo-o-carpeta-css> [--config ui-guardas.json]
```

- `revisar-texto.mjs` busca restos de máquina, montos con coma de miles, dobles negaciones, tuteo (si la voz es voseo) y las palabras internas del proyecto. Ignora comentarios. Imprime archivo, línea y regla; sale con código 1 si encuentra algo.
- `revisar-escala.mjs` cuenta tamaños de letra, radios, sombras y degradados distintos y marca los que quedan fuera de la escala. Con `--resumen` solo imprime los conteos (útil para auditar).

Para que corran en el CI del proyecto, usá las plantillas de Vitest de `assets/` (modo Blindar).

## 8. Cómo saber que funcionó

- **Prueba de cinco segundos:** alguien que no lo hizo abre la pantalla en el celular, sin contexto, y dice qué es y qué haría. Si lo dice con sus palabras y sin tropezar con jerga, el texto funciona.
- **Accesibilidad no baja:** PageSpeed (pagespeed.web.dev) en 96 o más, foco visible en todo.
- **Segundo recorrido:** después de aplicar, auditá otra vez y poné nota nueva. Lo que quede va en otra ronda.
- **Guardas en verde** en el CI.

## Archivos de esta skill

- `references/marca-forkode.md`: paleta con contrastes, letras, logos y los 8 principios de Forkode.
- `references/perfil-de-marca.md`: plantilla para la marca de un cliente.
- `references/senales-ia.md`: catálogo de rasgos con ejemplo, porqué, arreglo y fuente.
- `references/redaccion.md`: voz, formatos y ejemplos de antes y después.
- `references/escala.md`: valores de la escala y formato de `ui-guardas.json`.
- `references/auditoria.md`: recorrido, nota y formato del plan por fases.
- `references/fuentes.md`: fuentes para citar.
- `scripts/revisar-texto.mjs`, `scripts/revisar-escala.mjs`: guardas por consola (comparten `scripts/lib.mjs`; sus pruebas: `node --test scripts/pruebas.test.mjs`).
- `assets/copy.test.template.tsx`, `assets/design-scale.test.template.ts`, `assets/tokens.css`, `assets/ui-guardas.example.json`.
