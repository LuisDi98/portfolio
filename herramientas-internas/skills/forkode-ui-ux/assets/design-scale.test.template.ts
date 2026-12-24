/**
 * Guarda de escala (plantilla de forkode-ui-ux). Copiala a la carpeta de pruebas del proyecto,
 * por ejemplo src/lib/__tests__/design-scale.test.ts, y ajustá CSS_FILE.
 *
 * Falla si el CSS global tiene tamaños de letra, radios o sombras fuera de la escala, o más
 * degradados de los permitidos. Los valores permitidos salen de ui-guardas.json ("escala") o,
 * si no hay, de los de por defecto: variables del proyecto, em, 0, 50 %, 999px y anillos de foco.
 */
import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CSS_FILE = path.join(ROOT, 'src/app/globals.css'); // ajustá si hace falta

type Guardas = { escala?: Record<string, string[]>; degradadosPermitidos?: number };
const configPath = path.join(ROOT, 'ui-guardas.json');
const config: Guardas = existsSync(configPath) ? JSON.parse(readFileSync(configPath, 'utf8')) : {};

const DEFAULTS: Record<string, string[]> = {
  'font-size': ['^var\\(--(fs|text|font-size)-[\\w-]+\\)$', '^[0-9.]+em$', '^inherit$'],
  'border-radius': [
    '^0$', '^50%$', '^999px$',
    '^var\\(--(r|radius)-[\\w-]+\\)( var\\(--(r|radius)-[\\w-]+\\) 0 0)?$',
    '^calc\\(var\\(--(r|radius)-[\\w-]+\\) - [0-9.]+px\\)( calc\\(var\\(--(r|radius)-[\\w-]+\\) - [0-9.]+px\\) 0 0)?$',
  ],
  'box-shadow': ['^none$', '^var\\(--shadow(-[\\w-]+)?\\)$', '^(inset )?0 0 0 [0-9.]+(px)? .+$'],
};
const scale = { ...DEFAULTS, ...(config.escala ?? {}) };

const css = readFileSync(CSS_FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const values = (prop: string) =>
  [...css.matchAll(new RegExp(`(?<![-\\w])${prop}\\s*:\\s*([^;{}]+)`, 'g'))].map((m) =>
    m[1].replace(/!important/g, '').replace(/\s+/g, ' ').trim()
  );
const stray = (prop: string) => values(prop).filter((v) => !scale[prop].some((re) => new RegExp(re).test(v)));

describe('Escala de diseño', () => {
  it('usa solo los tamaños de letra de la escala', () => {
    expect(stray('font-size')).toEqual([]);
  });

  it('usa solo los radios de la escala', () => {
    expect(stray('border-radius')).toEqual([]);
  });

  it('solo hay sombra en lo que flota; el resto son anillos de foco o selección', () => {
    expect(stray('box-shadow')).toEqual([]);
  });

  it('no suma degradados de adorno', () => {
    const count = [...css.matchAll(/(?:repeating-)?(?:linear|radial|conic)-gradient\(/g)].length;
    expect(count).toBeLessThanOrEqual(config.degradadosPermitidos ?? 0);
  });
});
