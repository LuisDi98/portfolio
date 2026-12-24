/**
 * Guarda de texto (plantilla de forkode-ui-ux). Copiala a la carpeta de pruebas del proyecto,
 * por ejemplo src/lib/__tests__/copy.test.tsx, y ajustá COMPONENTS_DIR.
 *
 * Falla si en el texto visible de los componentes aparecen restos de máquina (códigos HTTP,
 * claves con guion bajo, fechas ISO, montos con coma de miles), dobles negaciones, imperativos
 * en tuteo (si la voz es voseo) o las palabras internas listadas en ui-guardas.json.
 * Una línea con el comentario "ui-guardas-ignorar" (o la siguiente) queda fuera.
 */
import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COMPONENTS_DIR = path.join(ROOT, 'src/components'); // ajustá si hace falta
const EXTRA_DIRS = [path.join(ROOT, 'src/app')]; // páginas con texto; quitá lo que no exista

type Guardas = { voz?: string; monedas?: string[]; palabrasInternas?: string[]; ignorar?: string[] };
const configPath = path.join(ROOT, 'ui-guardas.json');
const config: Guardas = existsSync(configPath) ? JSON.parse(readFileSync(configPath, 'utf8')) : {};

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const MACHINE_TEXT: Array<[string, RegExp]> = [
  ['código HTTP', /\bHTTP\s?\d{3}\b/],
  ['clave interna', /\b[A-ZÁÉÍÓÚÑ]{2,}(?:_[A-ZÁÉÍÓÚÑ0-9]+)+\b/],
  ['fecha ISO', /\b(19|20)\d{2}-\d{2}-\d{2}\b/],
  ['doble negación', /\bno hay evidencia de que\b/i],
  ...(config.monedas ?? ['₡']).map(
    (m) => ['monto con coma', new RegExp(`${esc(m)}\\s?\\d{1,3},\\d{3}\\b`)] as [string, RegExp]
  ),
];
// Imperativos en tuteo; la versión con voseo lleva tilde («Marcá»). Fuera quedan los que también
// son indicativo o sustantivo comunes («Sigue», «Compra»).
const TUTEO_VERBOS = [
  'Marca', 'Toca', 'Revisa', 'Intenta', 'Elige', 'Pulsa', 'Selecciona', 'Escribe', 'Prueba', 'Activa',
  'Puedes', 'Tienes', 'Quieres', 'Sabes', 'Necesitas', 'Haz', 'Escríbenos', 'Contáctanos', 'Llámanos',
  'Regístrate', 'Descubre', 'Explora', 'Agrega', 'Añade', 'Guarda', 'Comparte', 'Descarga', 'Comienza',
  'Empieza', 'Ingresa', 'Paga', 'Recibe', 'Mira', 'Encuentra', 'Disfruta', 'Conoce', 'Accede', 'Únete',
  'Obtén', 'Envía', 'Visita', 'Pide', 'Inicia',
];
const TUTEO_RE = new RegExp(`(?:^|[\\s«"'¿¡(])(?:${TUTEO_VERBOS.join('|')})(?![\\wáéíóú])`);
const TUTEO_FRASES = /(?:^|[^\wáéíóúñ])(?:para ti|contigo|tú)(?![\wáéíóúñ])/i;
const TUTEO = { test: (t: string) => TUTEO_RE.test(t) || TUTEO_FRASES.test(t) };
const INTERNAL = (config.palabrasInternas ?? []).map((w) => new RegExp(esc(w), 'i'));

const IGNORE = ['node_modules', '.next', '__tests__', '.test.', '.spec.', ...(config.ignorar ?? [])];
function files(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = path.join(dir, name);
    if (IGNORE.some((i) => p.includes(i))) return [];
    if (statSync(p).isDirectory()) return files(p);
    return /\.(tsx|jsx|ts|js)$/.test(name) ? [p] : [];
  });
}

/** Texto que puede verse: cadenas de una línea y texto entre etiquetas, sin comentarios ni imports. */
function visibleTexts(src: string): Array<{ line: number; text: string }> {
  const lines = src.split('\n');
  const ignored = new Set<number>();
  lines.forEach((l, i) => l.includes('ui-guardas-ignorar') && (ignored.add(i + 1), ignored.add(i + 2)));
  const clean = src
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/(^|[^:"'`\\])\/\/[^\n]*/g, (m, pre) => pre + ' '.repeat(m.length - pre.length));
  const lineAt = (i: number) => clean.slice(0, i).split('\n').length;
  const out: Array<{ line: number; text: string; jsx?: boolean }> = [];
  for (const m of clean.matchAll(/(["'`])((?:\\.|(?!\1)[^\\\n])*)\1/g)) {
    const line = lineAt(m.index!);
    if (/^\s*(import|export)\b.*\bfrom\b|^\s*import\s+['"]/.test(lines[line - 1] ?? '')) continue;
    out.push({ line, text: m[1] === '`' ? m[2].replace(/\$\{[^}]*\}/g, ' ') : m[2] });
  }
  // Texto entre etiquetas. Las expresiones {…} se cambian por un espacio y se revisa el texto fijo
  // que queda alrededor («Zona conexa: {nota}» → «Zona conexa: »).
  for (const m of clean.matchAll(/>([^<>]*)</g)) {
    let text = m[1];
    for (let i = 0; i < 3; i++) text = text.replace(/\{[^{}]*\}/g, ' ');
    if (/[{}]/.test(text)) continue;
    if (/&&|\|\||=>|=|\bconst\b|\blet\b|\breturn\b|\w\(|\)\s*;/.test(text)) continue;
    if (!/\p{L}/u.test(text) && !/[₡$€£]\s?\d/.test(text)) continue;
    out.push({ line: lineAt(m.index! + 1), text, jsx: true });
  }
  // Una cadena de una sola palabra suele ser código (clase, ruta, clave), salvo que sea una clave
  // en mayúsculas, una etiqueta con dos puntos o un monto. El texto entre etiquetas siempre cuenta.
  return out.filter(
    (t) => !ignored.has(t.line) && (t.jsx || /\s|\p{Lu}{2,}_|^\p{Lu}\p{Ll}+:$|^[₡$€£]\s?\d/u.test(t.text.trim()))
  );
}

const ALL = [COMPONENTS_DIR, ...EXTRA_DIRS].flatMap(files);

describe('Texto sin restos de máquina', () => {
  it('no muestra códigos, claves, fechas ISO ni montos con coma', () => {
    const found: string[] = [];
    for (const f of ALL) {
      for (const { line, text } of visibleTexts(readFileSync(f, 'utf8'))) {
        for (const [name, re] of MACHINE_TEXT) if (re.test(text)) found.push(`${path.relative(ROOT, f)}:${line} ${name}: «${text.trim()}»`);
      }
    }
    expect(found).toEqual([]);
  });

  it('no muestra palabras internas del motor', () => {
    const found: string[] = [];
    for (const f of ALL) {
      for (const { line, text } of visibleTexts(readFileSync(f, 'utf8'))) {
        for (const re of INTERNAL) if (re.test(text)) found.push(`${path.relative(ROOT, f)}:${line} «${text.trim()}»`);
      }
    }
    expect(found).toEqual([]);
  });
});

// Un if y no describe.runIf, para que también corra con bun test y Jest.
const VOSEO = (config.voz ?? 'voseo') === 'voseo';
describe('Una sola voz', () => {
  it('no mezcla tú y vos', () => {
    if (!VOSEO) return;
    const found: string[] = [];
    for (const f of ALL) {
      for (const { line, text } of visibleTexts(readFileSync(f, 'utf8'))) {
        if (TUTEO.test(text)) found.push(`${path.relative(ROOT, f)}:${line} «${text.trim()}»`);
      }
    }
    expect(found).toEqual([]);
  });
});

/*
 * Los formateadores del proyecto se prueban por su salida, no por el código. Ejemplo (BuscaChozas):
 *
 * import { renderToStaticMarkup } from 'react-dom/server';
 * import { revisionText } from '../listing-facts';
 * import { formatDay } from '../presentation';
 *
 * it('explica la revisión del enlace sin códigos', () => {
 *   const r = { revision_fecha: '2026-12-23T15:00:00Z', revision_estado: 'REVISAR', revision_motivo: 'HTTP 403' };
 *   expect(revisionText(r)).toMatch(/no pudimos abrir el anuncio\. Puede que ya no esté$/);
 *   for (const [, re] of MACHINE_TEXT) expect(revisionText(r)).not.toMatch(re);
 * });
 *
 * it('escribe fechas como el resto del sitio', () => {
 *   expect(formatDay('2026-12-07')).toMatch(/^7 dic/);
 * });
 */
