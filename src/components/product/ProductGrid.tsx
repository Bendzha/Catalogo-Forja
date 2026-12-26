import type { Producto } from '../../data/productos';
import ProductCard from './ProductCard';

interface ProductGridProps {
  productos: Producto[];
  className?: string;
}

export default function ProductGrid({ productos, className = 'lg:grid-cols-4' }: ProductGridProps) {
  return (
    <ul className={`grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 ${className}`}>
      {productos.map((producto) => (
        <ProductCard key={producto.id} producto={producto} />
      ))}
    </ul>
  );
}
