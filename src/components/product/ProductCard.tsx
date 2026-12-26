import { Link } from 'react-router-dom';
import type { Producto } from '../../data/productos';
import { rangoPrecio, rangoTallas } from '../../utils/catalogo';
import { formatCLP } from '../../utils/format';
import ProductImage from './ProductImage';

export default function ProductCard({ producto }: { producto: Producto }) {
  const { min, max } = rangoPrecio(producto);

  return (
    <li className="group relative flex flex-col">
      <div className="relative aspect-[4/5] border border-borde bg-white transition-colors group-hover:border-cielo">
        <ProductImage producto={producto} className="absolute inset-0 h-full w-full p-5 sm:p-7" />
      </div>
      <h3 className="mt-3 text-base">
        <Link to={`/producto/${producto.id}`} className="after:absolute after:inset-0 group-hover:underline underline-offset-4">
          {producto.nombre}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-acero">{rangoTallas(producto)}</p>
      <p className="mt-auto pt-2 text-lg font-bold tabular-nums">
        {max > min && <span className="text-sm font-normal text-acero">Desde </span>}
        {formatCLP(min)}
      </p>
    </li>
  );
}
