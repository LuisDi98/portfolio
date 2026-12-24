export function Filters({ count }: { count: number }) {
  return (
    <form className="filters">
      <label>Precio máximo <input type="number" /></label>
      <label><input type="checkbox" /> Margen flexible</label>
      <p className="hint">Podés combinar filtros. Hay {count} resultados.</p>
    </form>
  );
}
