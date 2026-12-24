// Utilidades compartidas por revisar-texto.mjs y revisar-escala.mjs. Sin dependencias.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

export const DEFAULT_IGNORE = ['node_modules', '.next', '.git', 'dist', 'build', '__tests__', '.test.', '.spec.'];

export function parseArgs(argv) {
  const out = { paths: [], flags: {} };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--config') out.flags.config = argv[++i];
    else if (a.startsWith('--')) out.flags[a.slice(2)] = true;
    else out.paths.push(a);
  }
  return out;
}

export function loadConfig(explicit, startPaths) {
  const candidates = [];
  if (explicit) candidates.push(explicit);
  // Busca ui-guardas.json en la carpeta actual y subiendo desde la primera ruta revisada.
  candidates.push(path.resolve('ui-guardas.json'));
  if (startPaths[0]) {
    let dir = path.resolve(startPaths[0]);
    if (existsSync(dir) && statSync(dir).isFile()) dir = path.dirname(dir);
    for (let i = 0; i < 6; i++) {
      candidates.push(path.join(dir, 'ui-guardas.json'));
      const up = path.dirname(dir);
      if (up === dir) break;
      dir = up;
    }
  }
  for (const c of candidates) {
    if (c && existsSync(c)) {
      try {
        return { config: JSON.parse(readFileSync(c, 'utf8')), from: c };
      } catch (e) {
        console.error(`No pude leer ${c}: ${e.message}`);
        process.exit(2);
      }
    }
  }
  if (explicit) {
    console.error(`No existe el archivo de configuración ${explicit}`);
    process.exit(2);
  }
  return { config: {}, from: null };
}

export function listFiles(paths, exts, ignore) {
  const files = [];
  const skip = (p) => ignore.some((part) => p.includes(part));
  const walk = (p) => {
    if (!existsSync(p)) {
      console.error(`No existe: ${p}`);
      process.exitCode = 2;
      return;
    }
    const st = statSync(p);
    if (st.isDirectory()) {
      for (const name of readdirSync(p)) {
        const child = path.join(p, name);
        if (!skip(child + (statSync(child).isDirectory() ? path.sep : ''))) walk(child);
      }
    } else if (exts.some((e) => p.endsWith(e))) {
      files.push(p);
    }
  };
  for (const p of paths) {
    // Un archivo nombrado a mano se revisa aunque su ruta coincida con "ignorar".
    if (existsSync(p) && statSync(p).isFile()) files.push(p);
    else walk(p);
  }
  return [...new Set(files)];
}

/** Reemplaza comentarios por espacios, conservando saltos de línea para no mover los números de línea. */
export function stripComments(src, { css = false } = {}) {
  const blank = (m) => m.replace(/[^\n]/g, ' ');
  let out = src.replace(/\/\*[\s\S]*?\*\//g, blank).replace(/<!--[\s\S]*?-->/g, blank);
  if (!css) out = out.replace(/(^|[^:"'`\\])\/\/[^\n]*/g, (m, pre) => pre + blank(m.slice(pre.length)));
  return out;
}

export function lineOf(src, index) {
  let line = 1;
  for (let i = 0; i < index && i < src.length; i++) if (src.charCodeAt(i) === 10) line++;
  return line;
}

/** Una línea (o la anterior) con "ui-guardas-ignorar" queda fuera de la revisión. */
export function ignoredLines(src) {
  const set = new Set();
  src.split('\n').forEach((l, i) => {
    if (l.includes('ui-guardas-ignorar')) {
      set.add(i + 1);
      set.add(i + 2);
    }
  });
  return set;
}

export function rel(p) {
  return path.relative(process.cwd(), p) || p;
}
