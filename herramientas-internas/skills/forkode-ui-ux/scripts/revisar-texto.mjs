#!/usr/bin/env node
// Revisa el texto visible de componentes y páginas en busca de lo que se lee como hecho por máquina.
//
// Uso:
//   node revisar-texto.mjs <carpeta-o-archivo>... [--config ui-guardas.json] [--json]
//
// Revisa solo texto que puede llegar a la pantalla: cadenas entre comillas y texto entre etiquetas
// (JSX, HTML, Vue, Svelte, Astro). Ignora comentarios, imports y líneas marcadas con
// "ui-guardas-ignorar". Sale con código 1 si encuentra algo, 0 si no, 2 si hay un error de uso.
import { readFileSync } from 'node:fs';
import { DEFAULT_IGNORE, ignoredLines, lineOf, listFiles, loadConfig, parseArgs, rel, stripComments } from './lib.mjs';

const EXTS = ['.tsx', '.jsx', '.ts', '.js', '.mjs', '.vue', '.svelte', '.astro', '.html', '.mdx'];

// Imperativos en tuteo que aparecieron en interfaces de Costa Rica. Quedan fuera los que también son
// indicativo o sustantivo comunes («Sigue», «Compra»). La versión con voseo lleva tilde
// ("Marcá", "Tocá"), así que no coincide.
const TUTEO = [
  'Marca', 'Toca', 'Revisa', 'Intenta', 'Elige', 'Pulsa', 'Selecciona', 'Escribe', 'Prueba', 'Activa',
  'Puedes', 'Tienes', 'Quieres', 'Sabes', 'Necesitas', 'Haz', 'Escríbenos', 'Contáctanos', 'Llámanos',
  'Regístrate', 'Descubre', 'Explora', 'Agrega', 'Añade', 'Guarda', 'Comparte', 'Descarga', 'Comienza',
  'Empieza', 'Ingresa', 'Paga', 'Recibe', 'Mira', 'Encuentra', 'Disfruta', 'Conoce', 'Accede', 'Únete',
  'Obtén', 'Envía', 'Visita', 'Pide', 'Inicia',
];
// Pronombres que solo usa el tuteo ("para vos" en voseo).
const TUTEO_FRASES = /(?:^|[^\wáéíóúñ])(?:para ti|contigo|tú)(?![\wáéíóúñ])/i;

export function __buildRules(config) {
  return buildRules(config);
}

function buildRules(config) {
  const monedas = config.monedas ?? ['₡'];
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rules = [
    { id: 'http', msg: 'Código HTTP a la vista: decí qué pasó y qué hacer', re: /\bHTTP\s?\d{3}\b/ },
    { id: 'clave', msg: 'Clave interna en mayúsculas con guion bajo', re: /\b[A-ZÁÉÍÓÚÑ]{2,}(?:_[A-ZÁÉÍÓÚÑ0-9]+)+\b/ },
    { id: 'fecha-iso', msg: 'Fecha ISO: usá el formateador de fechas del sitio («7 dic 2026»)', re: /\b(19|20)\d{2}-\d{2}-\d{2}\b/ },
    { id: 'doble-negacion', msg: 'Doble negación: una idea por frase, en positivo', re: /\bno hay evidencia de que\b|\bno\s+(?:es|son|sea|sean|está|están)\s+(?:im|in|des)[a-záéíóú]{3,}/i },
    { id: 'nulo', msg: 'Valor vacío de código a la vista', re: /(^|\s)(undefined|null|NaN|\[object Object\])(\s|$)/ },
  ];
  if (monedas.length) {
    rules.push({
      id: 'monto-coma',
      msg: 'Monto con coma de miles: usá el formateador del país («₡375 000»)',
      re: new RegExp(`(?:${monedas.map(esc).join('|')})\\s?\\d{1,3},\\d{3}\\b`),
    });
  }
  if ((config.voz ?? 'voseo') === 'voseo') {
    rules.push({
      id: 'tuteo',
      msg: 'Imperativo en tuteo en un sitio con voseo («Marcá», «Podés»)',
      re: new RegExp(`(?:^|[\\s«"'¿¡(])(?:${TUTEO.join('|')})(?![\\wáéíóú])`),
    });
    rules.push({ id: 'tuteo', msg: 'Pronombre de tuteo en un sitio con voseo («para vos»)', re: TUTEO_FRASES });
  }
  for (const word of config.palabrasInternas ?? []) {
    rules.push({ id: 'interna', msg: `Palabra interna del motor: «${word}»`, re: new RegExp(esc(word), 'i') });
  }
  return rules;
}

/** Devuelve los textos que pueden verse en pantalla, con su posición en el archivo. */
export function visibleTexts(src) {
  const texts = [];
  // Cadenas: "..." '...' `...` de una sola línea, fuera de imports y exports con from.
  const strRe = /(["'`])((?:\\.|(?!\1)[^\\\n])*)\1/g;
  let m;
  while ((m = strRe.exec(src))) {
    const lineStart = src.lastIndexOf('\n', m.index) + 1;
    const lineText = src.slice(lineStart, src.indexOf('\n', m.index) === -1 ? undefined : src.indexOf('\n', m.index));
    if (/^\s*(import|export)\b.*\bfrom\b/.test(lineText) || /^\s*import\s+['"]/.test(lineText)) continue;
    if (/require\(\s*$/.test(src.slice(Math.max(0, m.index - 10), m.index))) continue;
    // En plantillas `...${x}...` solo cuenta el texto fijo.
    const text = m[1] === '`' ? m[2].replace(/\$\{[^}]*\}/g, ' ') : m[2];
    texts.push({ index: m.index + 1, text, kind: 'cadena' });
  }
  // Texto entre etiquetas: >texto<. Las expresiones {…} se cambian por un espacio y se revisa el
  // texto fijo que queda alrededor («Zona conexa: {nota}» → «Zona conexa: »).
  const jsxRe = />([^<>]*)</g;
  while ((m = jsxRe.exec(src))) {
    let text = m[1];
    for (let i = 0; i < 3; i++) text = text.replace(/\{[^{}]*\}/g, ' ');
    if (/[{}]/.test(text)) continue; // expresión de varias líneas: es código
    // Código entre genéricos o comparaciones (useRef<T>(null); … <), no texto para personas.
    if (/&&|\|\||=>|=|\bconst\b|\blet\b|\breturn\b|\w\(|\)\s*;|\$\{/.test(text)) continue;
    // Texto con letras, o un monto suelto como «₡12,500».
    if (!/\p{L}/u.test(text) && !/[₡$€£]\s?\d/.test(text)) continue;
    texts.push({ index: m.index + 1, text, kind: 'texto' });
  }
  return texts;
}

function looksLikeCode(text) {
  if (/^[₡$€£]\s?\d/.test(text.trim())) return false; // un monto suelto sí se ve
  // className, rutas, CSS en línea, identificadores sueltos: no son texto para personas.
  if (/^[\w./:@#?=&%-]*$/.test(text) && !/\s/.test(text) && !/^[A-ZÁÉÍÓÚÑ]{2,}(_[A-Z0-9]+)+$/.test(text)) return true;
  if (/^(?:[\w-]+:)?[\w-]+(?:\[[^\]]+\])?(?:\s+(?:[\w-]+:)?[\w/.-]+(?:\[[^\]]+\])?)*$/.test(text) && /\b(flex|grid|text-|bg-|px-|py-|p-|m-|rounded|border|w-|h-|gap-)/.test(text)) return true;
  return false;
}

export function revisarArchivo(file, src, rules) {
  const clean = stripComments(src);
  const skip = ignoredLines(src);
  const found = [];
  for (const { index, text, kind } of visibleTexts(clean)) {
    if (!text.trim() || (kind === 'cadena' && looksLikeCode(text))) continue;
    const line = lineOf(clean, index);
    if (skip.has(line)) continue;
    for (const r of rules) {
      const hit = text.match(r.re);
      if (hit) found.push({ file, line, rule: r.id, msg: r.msg, match: hit[0].trim(), text: text.trim().slice(0, 120), kind });
    }
  }
  // Punto y coma en frases (texto con 5 palabras o más que no parece CSS).
  for (const { index, text } of visibleTexts(clean)) {
    const words = text.trim().split(/\s+/);
    if (words.length >= 5 && /;\s+\p{L}/u.test(text) && !/[\w-]+:\s*[^;]+;/.test(text)) {
      const line = lineOf(clean, index);
      if (!skip.has(line)) found.push({ file, line, rule: 'punto-y-coma', msg: 'Frase encadenada con punto y coma: una idea por frase', match: ';', text: text.trim().slice(0, 120) });
    }
  }
  return found;
}

function main() {
  const { paths, flags } = parseArgs(process.argv.slice(2));
  if (!paths.length || flags.help) {
    console.log('Uso: node revisar-texto.mjs <carpeta-o-archivo>... [--config ui-guardas.json] [--json]');
    process.exit(paths.length ? 0 : 2);
  }
  const { config, from } = loadConfig(flags.config, paths);
  const rules = buildRules(config);
  const ignore = [...DEFAULT_IGNORE, ...(config.ignorar ?? [])];
  const files = listFiles(paths, EXTS, ignore);
  const findings = files.flatMap((f) => revisarArchivo(rel(f), readFileSync(f, 'utf8'), rules));

  if (flags.json) {
    console.log(JSON.stringify({ config: from, archivos: files.length, hallazgos: findings }, null, 2));
  } else {
    if (from) console.log(`Configuración: ${rel(from)}`);
    for (const f of findings) console.log(`${f.file}:${f.line}  [${f.rule}] ${f.msg}\n    «${f.text}»`);
    const byRule = findings.reduce((acc, f) => ((acc[f.rule] = (acc[f.rule] ?? 0) + 1), acc), {});
    const resumen = Object.entries(byRule).map(([k, v]) => `${k}: ${v}`).join(', ');
    console.log(`\n${files.length} archivos revisados, ${findings.length} hallazgos${resumen ? ` (${resumen})` : ''}.`);
  }
  if (process.exitCode !== 2) process.exitCode = findings.length ? 1 : 0;
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('revisar-texto.mjs')) main();
