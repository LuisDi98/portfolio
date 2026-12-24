// Pruebas de los dos scripts: node --test scripts/pruebas.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { revisarArchivo } from './revisar-texto.mjs';
import { scanCss, scanMarkup } from './revisar-escala.mjs';

const reglasTexto = async (config = {}) => {
  // buildRules no se exporta para no ampliar la API; se reconstruye por la salida del archivo.
  const mod = await import('./revisar-texto.mjs');
  return mod.__buildRules ? mod.__buildRules(config) : null;
};

test('revisar-texto marca restos de máquina y tuteo', async () => {
  const rules = await reglasTexto({ palabrasInternas: ['zona conexa'] });
  const src = `export function Card() {
  return (<div className="flex gap-2 rounded-lg">
    <p>Revisar · 23 dic 2026 · HTTP 403</p>
    <span>{'Publicada el 2026-12-07'}</span>
    <span>Precio ₡375,000</span>
    <button>Marca el corazón para guardar</button>
    <small>Queda en zona conexa Moravia</small>
    <em>Homicidios 1,29× el país; no hay evidencia de que sean bajos</em>
    <b>{"EXCEPCION_SUPERIOR: incluye agua"}</b>
  </div>);
}`;
  const ids = revisarArchivo('x.tsx', src, rules).map((f) => f.rule);
  for (const id of ['http', 'fecha-iso', 'monto-coma', 'tuteo', 'interna', 'doble-negacion', 'clave', 'punto-y-coma']) {
    assert.ok(ids.includes(id), `falta ${id}: ${ids}`);
  }
});

test('revisar-texto deja pasar voseo, comentarios, imports y código', async () => {
  const rules = await reglasTexto({ palabrasInternas: ['zona conexa'] });
  const src = `import { X } from 'HTTP_LIB';
// HTTP 403 en un comentario no cuenta; tampoco EXCEPCION_SUPERIOR
const ref = useRef<HTMLImageElement>(null); const b = useRef<HTMLButtonElement>(null);
if (estado === 'REVISAR') x();
export const C = () => (<p className="text-sm">Marcá el corazón y tocá para quitarla. ₡375 000, 7 dic 2026.</p>);
const raw = 'EXCEPCION_SUPERIOR'; // ui-guardas-ignorar
`;
  assert.deepEqual(revisarArchivo('y.tsx', src, rules), []);
});

test('revisar-texto con voz libre no busca tuteo', async () => {
  const rules = await reglasTexto({ voz: 'tuteo' });
  assert.deepEqual(revisarArchivo('z.tsx', '<p>Marca el corazón</p>', rules), []);
});

test('revisar-escala separa valores de la escala de los sueltos', () => {
  const css = `.a{font-size:var(--fs-md)} .b{font-size:13px} .c{border-radius:var(--r-card)} .d{border-radius:9px}
.e{box-shadow:var(--shadow-float)} .f{box-shadow:0 2px 4px rgba(0,0,0,.1)} .g{box-shadow:0 0 0 2px var(--accent)}
.h{background:linear-gradient(90deg,red,blue)}`;
  const r = scanCss('a.css', css);
  assert.equal(r.decls.length, 7);
  assert.equal(r.gradients.length, 1);
});

test('revisar-escala ve Tailwind con valores sueltos y degradados', () => {
  const r = scanMarkup('p.tsx', '<div className="text-[13px] rounded-[9px] shadow-lg text-[#fff] bg-gradient-to-r from-cyan-500" />');
  assert.deepEqual(r.utilities.map((u) => u.value), ['text-[13px]', 'rounded-[9px]', 'shadow-lg']);
  assert.equal(r.gradients.length, 1);
});

test('revisar-texto ve texto pegado a expresiones, montos sueltos y pronombres de tuteo', async () => {
  const rules = await reglasTexto({ palabrasInternas: ['zona conexa', 'Orquestador'] });
  const src = `export const C = ({ nota, estado }) => (
  <article>
    <p className="note">Zona conexa: {nota}</p>
    <p>
      Orquestador: {estado}
    </p>
    <span className="price">₡12,500</span>
    <p>Paga de forma segura. Recibe tus pedidos.</p>
    <p>Productos seleccionados para ti.</p>
  </article>
);`;
  const found = revisarArchivo('w.tsx', src, rules);
  const ids = found.map((f) => f.rule);
  assert.equal(ids.filter((i) => i === 'interna').length, 2, JSON.stringify(found));
  assert.ok(ids.includes('monto-coma'), JSON.stringify(found));
  assert.ok(found.filter((f) => f.rule === 'tuteo').length >= 2, JSON.stringify(found));
});

test('revisar-texto no marca voseo ni pronombres de voseo', async () => {
  const rules = await reglasTexto({});
  const src = '<p>Pagá con SINPE y recibí tu pedido hoy. Es para vos. {total}</p>';
  assert.deepEqual(revisarArchivo('v.tsx', src, rules), []);
});
