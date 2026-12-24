# Cómo auditar una interfaz

## 1. Recorrer

- En vivo si se puede: computadora (≈1440 px) y celular (375 a 500 px). Listado, detalle, filtros, estados vacíos, error y modo oscuro si existe.
- Si solo hay código: componentes, CSS global y la capa que arma textos. Decí que no la viste en vivo.
- Anotá textos exactos, no paráfrasis: «HTTP 403», no "un código de error".
- No toques datos reales (favoritos, notas, estados) para probar. Una auditoría no cambia nada.

## 2. Medir

```bash
node <skill>/scripts/revisar-texto.mjs src/components
node <skill>/scripts/revisar-escala.mjs src/app/globals.css --resumen
```

Los números sirven de evidencia: «30 tamaños de letra, 25 sombras, 10 degradados».

## 3. Poner nota

"Qué tan IA se ve", de 1 (hecho con criterio propio) a 10 (plantilla sin tocar). Referencias:

- **8–10:** texto de máquina a la vista, plantilla de métricas, degradados, voz mezclada, todo con el mismo peso.
- **5–7:** el diseño tiene algo propio pero el texto delata, o al revés.
- **3–4:** quedan detalles: repetición entre tarjetas, alguna palabra del motor, un exceso de íconos.
- **1–2:** cada decisión visible tiene razón del proyecto.

Decí la nota con dos o tres razones, primero las de texto. Decí también lo que sí se siente humano (en BuscaChozas: el voseo, los colones, los nombres de las personas, los datos del OIJ y el INEC), porque eso es lo que conviene empujar.

## 4. Formato de la entrega

**En el chat (unas 300 palabras como máximo):**

1. Una frase con la nota y lo que más delata.
2. Dos o tres razones, primero las de texto, con el texto exacto entre comillas.
3. Lo que sí se siente propio y conviene empujar, en una línea.
4. Las tres primeras cosas que cambiarías, en orden, una línea cada una.
5. Las decisiones que le tocan al dueño, si las hay.
6. Dónde está el plan completo.

**El plan completo, aparte** (documento o `plan-auditoria.md`):

Resumen de dos párrafos: qué delata más y cuántos cambios en cuántas fases. Después, por fase:

| # | Cambio | Hoy | Propuesta | Prioridad | Esfuerzo |
|---|---|---|---|---|---|
| 1.1 | Quitar datos de máquina | «Revisar · 23 dic 2026 · HTTP 403» | «El 23 dic 2026 no pudimos abrir el anuncio. Puede que ya no esté» | Alta | Bajo |

Y debajo de cada tabla, "Por qué cada cambio deja de leerse como IA": una o dos frases por cambio con el criterio técnico, dónde se cambia en el código y la fuente.

Fases, en este orden:

1. **Texto y datos crudos:** el salto más grande con el menor esfuerzo; casi todo en la capa de presentación.
2. **Jerarquía y composición:** qué va primero, una acción principal, filtros por capas, píldoras con función.
3. **Detalles visuales con carácter:** escala, radios, sombras, color con función, íconos, faltantes.

Cerrá con:

- **Lo que no cambia:** la marca (paleta, letras, recursos) y los principios (contraste, foco, una acción, nada se pierde en celular).
- **Cómo saber que funcionó:** guardas automáticas, prueba de cinco segundos, accesibilidad que no baja.
- **Decisiones abiertas:** lo que cambia costumbres de uso le toca al dueño (por ejemplo, qué puntaje se muestra, plegar filtros).
- **Fuentes** citadas de `fuentes.md`.

## 5. Segundo recorrido

Después de aplicar, auditá de nuevo con nota nueva («bajó de 7 a 4») y una lista corta de lo que queda, por prioridad. Lo que delata en la segunda vuelta suele ser repetición y palabras del motor que sobrevivieron en lugares menos vistos (el detalle, los filtros avanzados).
