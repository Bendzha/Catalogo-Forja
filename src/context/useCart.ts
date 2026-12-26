import { createContext, useContext } from 'react';
import type { LineaCotizacion } from '../utils/cotizacion';

export interface CartContextValue {
  lineas: LineaCotizacion[];
  agregar: (cantidades: Record<string, number>) => void;
  cambiarCantidad: (sku: string, cantidad: number) => void;
  quitarProducto: (productoId: string) => void;
  vaciar: () => void;
  totalUnidades: number;
  totalPrecio: number;
}

export const CartContext = createContext<CartContextValue | undefined>(undefined);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>');
  return ctx;
}
