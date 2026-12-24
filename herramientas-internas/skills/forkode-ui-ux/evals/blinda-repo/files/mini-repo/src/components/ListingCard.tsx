type Props = { zona: string; precio: string; nota: string; estado: string };

export function ListingCard({ zona, precio, nota, estado }: Props) {
  return (
    <article className="card">
      <h3 className="card-title">{zona}</h3>
      <p className="price">{precio}</p>
      <p className="note">Zona conexa: {nota}</p>
      <p className="status">Orquestador: {estado}</p>
      <button className="btn">Marca el corazón para guardar</button>
    </article>
  );
}
