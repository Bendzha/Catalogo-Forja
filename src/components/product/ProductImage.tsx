import type { Producto } from '../../data/productos';
import { EMPRESA } from '../../config';

interface ProductImageProps {
  producto: Producto;
  className?: string;
  prioridad?: boolean;
  /** Oculta el texto "Foto pendiente" en miniaturas. */
  mini?: boolean;
}

export default function ProductImage({ producto, className = '', prioridad, mini }: ProductImageProps) {
  if (!producto.imagen) {
    return (
      <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
        <img src={EMPRESA.logo} alt="" className={`${mini ? 'w-8' : 'w-20'} opacity-35 grayscale`} />
        {!mini && <span className="text-sm text-acero">Foto pendiente</span>}
      </div>
    );
  }
  return (
    <img
      src={producto.imagen}
      alt={producto.nombre}
      loading={prioridad ? 'eager' : 'lazy'}
      decoding="async"
      className={`object-contain ${className}`}
    />
  );
}
