# Catálogo de señales de IA en interfaces

Cada rasgo trae: ejemplo real (casi todos de BuscaChozas antes de las rondas de diciembre de 2026), por qué se lee como IA, cómo se arregla y la fuente. Las fuentes completas están en `fuentes.md`.

Ningún rasgo solo prueba nada. Lo que delata es la suma, igual que en el texto escrito por IA (Wikipedia, vía TechCrunch). Si un rasgo es parte de la marca del proyecto, se queda y cambia el uso.

## Índice

- Texto: T1 a T10
- Composición: C1 a C5
- Visual: V1 a V6
- Proceso: P1 a P3

---

## Texto

### T1. Restos de máquina en pantalla
- **Ejemplo:** «Revisar · 23 dic 2026 · HTTP 403» en caja amarilla; «EXCEPCION_SUPERIOR:» dentro de Contras; «Orquestador: agy»; un ID interno en el detalle.
- **Por qué:** es texto para el sistema, no para la persona. Wikipedia lo llama "restos de chatbot"; NN/g pide ocultar códigos y decir qué hacer.
- **Arreglo:** traducir en la capa de presentación: «El 23 dic 2026 no pudimos abrir el anuncio. Puede que ya no esté». La clave se vuelve frase («Lo que lo compensa: …»). El valor crudo se queda en la base.
- **Guarda:** `revisar-texto.mjs` (reglas `http`, `clave`, `fecha-iso`).

### T2. Palabras del motor
- **Ejemplo:** «zona conexa», «margen flexible», «Estrictas / Flexibles ≥60%», «Datos técnicos», «Quién publica: Contacto en portal».
- **Por qué:** son nombres de la lógica interna. La persona no piensa en "zona conexa", piensa en "queda en Moravia, al lado de la zona que buscan".
- **Arreglo:** función de traducción (en BuscaChozas, `plainNote`, `humanizeReason`, `phoneFallback`) y lista de palabras prohibidas por proyecto en `ui-guardas.json`.
- **Guarda:** `revisar-texto.mjs` con `palabrasInternas`.

### T3. Dos formatos para lo mismo
- **Ejemplo:** «Publicada el 2026-12-07» junto a «23 dic 2026»; «₡375,000» junto a «₡375 000».
- **Por qué:** delata textos armados en lugares distintos, sin una fuente común. Nadie que escribe a mano cambia de formato a mitad de la página.
- **Arreglo:** un solo formateador es-CR (`Intl.NumberFormat('es-CR')`, fechas «7 dic 2026»), usado también en textos que llegan ya escritos desde un parser.
- **Guarda:** `revisar-texto.mjs` (reglas `fecha-iso`, `monto-coma`).

### T4. Voz que cambia
- **Ejemplo:** «Marca el corazón para guardar favoritas» y «toca para quitarla» junto a «Intentá» y «activá».
- **Por qué:** frases de distintas tandas pegadas sin revisar. El voseo es lo más local de un sitio de Costa Rica; mezclado, se pierde.
- **Arreglo:** una voz para todo. Voseo: «Marcá», «tocá», «podés». Ojo con los imperativos en tuteo sin tilde: Marca, Toca, Revisa, Intenta, Elige, Pulsa, Selecciona, Escribe, Prueba, Activa, Puedes, Tienes.
- **Guarda:** `revisar-texto.mjs` (regla `tuteo`, si `voz` es `voseo`).

### T5. La misma advertencia en todos lados
- **Ejemplo:** «Confianza media» y «no hay evidencia de que sean bajos» en casi cada tarjeta; «Los datos del distrito no garantizan la seguridad de la vivienda» repetido.
- **Por qué:** una plantilla que se repite sin mirar el caso. La guía de estadística oficial del Reino Unido pide decir qué se puede concluir y poner el aviso junto a lo que matiza.
- **Arreglo:** el aviso una vez, en el panel o junto al dato. La confianza solo se dice cuando cambia la lectura (cuando es baja).

### T6. Dobles negaciones y cadenas con punto y coma
- **Ejemplo:** «Homicidios 1,29× el país; no hay evidencia de que sean bajos»; «estuvo en Precaución alta 8 de 36 trimestres; desde mar-2025 está en Intermedia; antes, Sin evidencia suficiente».
- **Por qué:** es la sintaxis típica del texto generado: todo en una frase, con matices encadenados.
- **Arreglo:** una idea por frase. «Homicidios algo arriba del promedio del país (1,29×).» «Desde marzo de 2025 la zona está en nivel intermedio.»
- **Guarda:** `revisar-texto.mjs` (regla `doble-negacion`, parcial).

### T7. Variación elegante
- **Ejemplo:** «Contacto en portal», «Contacto en el portal», «Contacto: Pendiente» y el botón «Contactar en portal» en la misma tarjeta.
- **Por qué:** decir lo mismo cuatro veces con palabras distintas es la "variación elegante" que Wikipedia marca como rasgo de IA.
- **Arreglo:** una acción que nombra su destino («Escribir en Casa506») y el estado solo cuando cambió («Ya les escribimos»). Smashing: la etiqueta dice qué pasa al tocarla.

### T8. Etiquetas de base de datos
- **Ejemplo:** «Propietario / Anunciante», «Favorita · Sin votos», «Catálogo leído a las 13:39».
- **Por qué:** una barra en una etiqueta y palabras como "votos" suenan a columnas de una tabla.
- **Arreglo:** «Contacto», «Nadie la marcó todavía», «Al día a las 13:39».

### T9. Puntajes sin explicación
- **Ejemplo:** «Ajuste del alquiler · 7,8/10» y «Flexible 80%» juntos en cada tarjeta.
- **Por qué:** un número sin origen parece inventado, y dos puntajes que miden casi lo mismo confunden.
- **Arreglo:** uno visible y concreto («Cumple 4 de 5»), y el otro en el detalle, desplegable, con lo que suma y lo que resta en palabras.

### T10. Explicar lo obvio
- **Ejemplo:** «Para ver también fichas con confianza baja, activá «Incluir confianza baja».» al lado de esa misma casilla.
- **Por qué:** está en la lista de Supercharge; la casilla ya dice qué hace.
- **Arreglo:** borrar la pista.

## Composición

### C1. Todo con el mismo peso
- **Ejemplo:** 4 filas y unos 20 controles de filtro del mismo tamaño y estilo.
- **Por qué:** nadie decidió qué importa. Canatselis recomienda revelar opciones solo cuando hacen falta.
- **Arreglo:** a la vista, lo que se usa siempre (búsqueda, zona, precio, orden). El resto en «Más filtros (N activos)».

### C2. Plantilla de métricas
- **Ejemplo:** cuatro tarjetas con número grande, etiqueta chica, ícono en un cuadrito de color y conteo animado.
- **Por qué:** Impeccable la nombra como el tablero genérico por excelencia.
- **Arreglo:** una línea de texto: «105 activas · 15 favoritas · 0 contactadas», que siga siendo tocable si filtraba.

### C3. Píldoras sin función
- **Ejemplo:** 17 reglas con radio de 999 px y chips de solo lectura («Agregada», «♥ Ambos», «Flexible 80%»).
- **Por qué:** chips que no hacen nada están en la lista de Supercharge, y enseñan mal: la forma de píldora promete que se puede tocar.
- **Arreglo:** píldora solo para filtros y selección; lo informativo como texto secundario.

### C4. Varios botones con peso de principal
- **Ejemplo:** «Ver detalles» con borde cyan, «Comparar» y «Contactar» compitiendo en cada tarjeta.
- **Por qué:** rompe la pirámide de botones de Refactoring UI (primaria sólida, secundaria con borde, terciaria como enlace).
- **Arreglo:** el nombre o la tarjeta abre el detalle; comparar como casilla chica; contacto como único botón sólido.

### C5. Vacíos y faltantes de plantilla
- **Ejemplo:** cuadro con degradado navy, ícono de casa y «Sin fotos».
- **Por qué:** un contenedor de imagen vacío con ícono es un marcador de plantilla.
- **Arreglo:** superficie neutra con texto escrito a mano y el siguiente paso: «Este anuncio no trae fotos · Verlo en MercadoTop». Lo mismo en tarjeta y detalle.

## Visual

### V1. Degradados y brillo del acento
- **Ejemplo:** encabezado con dos degradados radiales, silueta de ciudad y brillo cyan; barras de progreso con degradado.
- **Por qué:** degradado más acento brillante sobre oscuro es la firma de IA más citada (Supercharge, Canatselis, Alan West).
- **Arreglo:** superficie plana y un recurso propio de la marca (en Forkode, la línea de circuito).
- **Guarda:** `revisar-escala.mjs` cuenta degradados.

### V2. Íconos de librería por todos lados
- **Ejemplo:** pin antes de cada zona, check antes de servicios, enchufe, casa de Lucide como logo.
- **Por qué:** exceso de Lucide (Supercharge); una casa de librería es el logo de cualquier app de bienes raíces. Refactoring UI: los íconos llenos compiten con el texto.
- **Arreglo:** íconos solo donde ayudan a comparar de un vistazo (cama, baño, alerta). Servicios como frase: «Incluye agua, luz, cable». Logotipo de texto.

### V3. Muchos tamaños de letra
- **Ejemplo:** unos 30 tamaños en globals.css: 13 px, 12,5 px, 11,5 px, 0,78 rem…
- **Por qué:** elementos con la misma función en tamaños apenas distintos son "jerarquía inconsistente" (Supercharge).
- **Arreglo:** cinco pasos con variables. Ver `escala.md`.
- **Guarda:** `revisar-escala.mjs`.

### V4. Muchos radios y sombras
- **Ejemplo:** radios de 8, 9, 10, 12, 14, 16, 18 y 999 px; 25 sombras distintas.
- **Por qué:** la sombra genérica sobre rectángulos redondeados es de lo que Impeccable describe como olvidable.
- **Arreglo:** dos radios; sombra solo en lo que flota. Si la sombra significa "esto flota", deja de ser adorno.
- **Guarda:** `revisar-escala.mjs`.

### V5. Letra sin carácter para todo
- **Ejemplo:** Inter en títulos, precios, botones y texto, todo al mismo peso.
- **Por qué:** la primera recomendación de Canatselis es una letra de títulos con opinión.
- **Arreglo:** la letra de marca en títulos, precios y nombres, con más peso y números tabulares.

### V6. Hero de plantilla
- **Ejemplo (Lumen):** etiqueta "eyebrow" arriba de cada título, palabra en cursiva dorada, rayita, píldora, grilla con halos, tres tarjetas iguales.
- **Por qué:** es la composición más repetida de las landings generadas.
- **Arreglo:** partir del contenido propio: el modelo destacado con su dibujo y sus medidas, el dato que solo este negocio tiene.

## Proceso

### P1. Aceptar el valor por defecto
- **Por qué:** es la causa de todo lo anterior. Tailwind eligió colores y componentes de demostración, miles de proyectos los copiaron y el modelo aprendió esos valores como la respuesta más probable (Alan West).
- **Arreglo:** antes de cada decisión visible, una razón del proyecto. Si no la hay, preguntar o elegir algo que sí la tenga.

### P2. Arreglar sin mirar
- **Por qué:** los cambios de diseño se rompen en anchos que nadie miró.
- **Arreglo:** revisar en vivo en computadora y celular después de cada fase.

### P3. Arreglar sin guardas
- **Por qué:** el próximo cambio, de una persona o de una IA, vuelve a meter el valor por defecto.
- **Arreglo:** pruebas que fallan si vuelven los restos de máquina, el tuteo o los valores fuera de escala.
