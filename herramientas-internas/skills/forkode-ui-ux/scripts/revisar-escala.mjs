#!/usr/bin/env node
// Cuenta tamaños de letra, radios, sombras y degradados, y marca los que quedan fuera de la escala.
//
// Uso:
//   node revisar-escala.mjs <archivo-o-carpeta>... [--config ui-guardas.json] [--resumen] [--json]
//
// Revisa CSS y SCSS (declaraciones font-size, border-radius, box-shadow y degradados) y, en
// componentes .tsx/.jsx/.html/.vue, las clases de Tailwind con valores sueltos (text-[13px],
// rounded-[9px], shadow-[...]) y los degradados (bg-gradient-to-*, bg-linear-*, bg-radial*).
// Con --resumen solo imprime conteos y sale con 0. Sin él, sale con 1 si hay valores fuera de escala.
import { readFileSync } from 'node:fs';
import { DEFAULT_IGNORE, ignoredLines, lineOf, listFiles, loadConfig, parseArgs, rel, stripComments } from './lib.mjs';

const CSS_EXTS = ['.css', '.scss', '.sass', '.less'];
const MARKUP_EXTS = ['.tsx', '.jsx', '.html', '.vue', '.svelte', '.astro'];

const DEFAULT_SCALE = {
  // Cualquier variable de la escala del proyecto cuenta como decisión; los valores sueltos no.
  'font-size': ['^var\\(--(fs|text|font-size)-[\\w-]+\\)$', '^[0-9.]+em$', '^inherit$'],
  'border-radius': [
    '^0$', '^50%$', '^999px$', '^9999px$',
    '^var\\(--(r|radius)-[\\w-]+\\)( var\\(--(r|radius)-[\\w-]+\\) 0 0)?$',
    '^calc\\(var\\(--(r|radius)-[\\w-]+\\) - [0-9.]+px\\)( calc\\(var\\(--(r|radius)-[\\w-]+\\) - [0-9.]+px\\) 0 0)?$',
  ],
  'box-shadow': ['^none$', '^var\\(--shadow(-[\\w-]+)?\\)$', '^(inset )?0 0 0 [0-9.]+(px)? .+$'],
};

const PROPS = Object.keys(DEFAULT_SCALE);

function normalize(v) {
  return v.replace(/!important/g, '').replace(/\s+/g, ' ').trim();
}

export function scanCss(file, src) {
  const clean = stripComments(src, { css: true });
  const skip = ignoredLines(src);
  const decls = [];
  const declRe = /(?<![-\w])(font-size|border-radius|box-shadow)\s*:\s*([^;{}]+)/g;
  let m;
  while ((m = declRe.exec(clean))) {
    const line = lineOf(clean, m.index);
    if (!skip.has(line)) decls.push({ file, line, prop: m[1], value: normalize(m[2]) });
  }
  const gradients = [];
  const gradRe = /(?:repeating-)?(linear|radial|conic)-gradient\(/g;
  while ((m = gradRe.exec(clean))) {
    const line = lineOf(clean, m.index);
    if (!skip.has(line)) gradients.push({ file, line, value: m[0] });
  }
  return { decls, gradients, utilities: [] };
}

export function scanMarkup(file, src) {
  const clean = stripComments(src);
  const skip = ignoredLines(src);
  const utilities = [];
  const gradients = [];
  const utilRe = /(?<![\w-])(text|rounded(?:-[trbl]{1,2})?|shadow)-(\[[^\]\s]+\]|xs|sm|base|md|lg|xl|[2-9]xl|none|full|inner)(?![\w-])/g;
  let m;
  while ((m = utilRe.exec(clean))) {
    const line = lineOf(clean, m.index);
    if (skip.has(line)) continue;
    const kind = m[1].startsWith('rounded') ? 'border-radius' : m[1] === 'text' ? 'font-size' : 'box-shadow';
    // text-[#fff] o text-[var(--color)] son colores, no tamaños.
    if (kind === 'font-size' && m[2].startsWith('[') && !/^\[[\d.]+(px|rem|em)\]$/.test(m[2])) continue;
    utilities.push({ file, line, prop: kind, value: m[0], arbitrary: m[2].startsWith('[') });
  }
  const gradRe = /(?<![\w-])(bg-gradient-to-[a-z]+|bg-linear-[\w-]+|bg-radial(?:-[\w-]+)?|bg-conic(?:-[\w-]+)?|(?:linear|radial|conic)-gradient\()/g;
  while ((m = gradRe.exec(clean))) {
    const line = lineOf(clean, m.index);
    if (!skip.has(line)) gradients.push({ file, line, value: m[0] });
  }
  return { decls: [], gradients, utilities };
}

function main() {
  const { paths, flags } = parseArgs(process.argv.slice(2));
  if (!paths.length || flags.help) {
    console.log('Uso: node revisar-escala.mjs <archivo-o-carpeta>... [--config ui-guardas.json] [--resumen] [--json]');
    process.exit(paths.length ? 0 : 2);
  }
  const { config, from } = loadConfig(flags.config, paths);
  const scale = { ...DEFAULT_SCALE, ...(config.escala ?? {}) };
  const allowed = Object.fromEntries(PROPS.map((p) => [p, (scale[p] ?? []).map((s) => new RegExp(s))]));
  const gradAllowed = config.degradadosPermitidos ?? 0;
  const ignore = [...DEFAULT_IGNORE, ...(config.ignorar ?? [])];

  const files = listFiles(paths, [...CSS_EXTS, ...MARKUP_EXTS], ignore);
  const decls = [];
  const gradients = [];
  const utilities = [];
  for (const f of files) {
    const src = readFileSync(f, 'utf8');
    const r = CSS_EXTS.some((e) => f.endsWith(e)) ? scanCss(rel(f), src) : scanMarkup(rel(f), src);
    decls.push(...r.decls);
    gradients.push(...r.gradients);
    utilities.push(...r.utilities);
  }

  const distinct = (prop) => new Set([...decls.filter((d) => d.prop === prop).map((d) => d.value), ...utilities.filter((u) => u.prop === prop).map((u) => u.value)]);
  const counts = Object.fromEntries(PROPS.map((p) => [p, distinct(p).size]));
  const stray = [
    ...decls.filter((d) => !allowed[d.prop].some((re) => re.test(d.value))),
    ...utilities.filter((u) => u.arbitrary),
  ];
  // Clases de Tailwind por defecto: no son "sueltas", pero cuentan para la variedad.
  const gradStray = gradients.length > gradAllowed ? gradients : [];

  const resumen = {
    archivos: files.length,
    'tamaños de letra distintos': counts['font-size'],
    'radios distintos': counts['border-radius'],
    'sombras distintas': counts['box-shadow'],
    degradados: gradients.length,
    'valores fuera de escala': stray.length,
  };

  if (flags.json) {
    console.log(JSON.stringify({ config: from, resumen, fueraDeEscala: stray, degradados: gradients }, null, 2));
  } else {
    if (from) console.log(`Configuración: ${rel(from)}`);
    if (!flags.resumen) {
      for (const s of stray) console.log(`${s.file}:${s.line}  [${s.prop}] fuera de escala: ${s.value}`);
      for (const g of gradStray) console.log(`${g.file}:${g.line}  [degradado] ${g.value}`);
    }
    console.log('');
    for (const [k, v] of Object.entries(resumen)) console.log(`${k}: ${v}`);
    if (gradients.length && gradAllowed) console.log(`degradados permitidos: ${gradAllowed}`);
  }
  if (process.exitCode !== 2) process.exitCode = flags.resumen ? 0 : stray.length || gradStray.length ? 1 : 0;
}

if (process.argv[1]?.endsWith('revisar-escala.mjs')) main();
