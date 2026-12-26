import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { buscarSku, compararTallas, precioVigente } from '../utils/catalogo';
import type { LineaCotizacion } from '../utils/cotizacion';
import { CartContext } from './useCart';

const STORAGE_KEY = 'arias-carrito-v1';
const MAXIMO = 9999;

type Cantidades = Record<string, number>;

const limpiar = (n: unknown) => Math.min(MAXIMO, Math.max(0, Math.floor(Number(n) || 0)));

// Solo se guardan SKU y cantidad. Nombre, foto y precio salen siempre del catálogo,
// así una cotización antigua nunca muestra precios vencidos.
function cargar(): Cantidades {
  try {
    const datos: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    if (!Array.isArray(datos)) return {};
    const cantidades: Cantidades = {};
    for (const item of datos) {
      const cantidad = limpiar(item?.cantidad);
      if (typeof item?.sku === 'string' && buscarSku(item.sku) && cantidad > 0) {
        cantidades[item.sku] = cantidad;
      }
    }
    return cantidades;
  } catch {
    return {};
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cantidades, setCantidades] = useState<Cantidades>(cargar);

  useEffect(() => {
    try {
      const datos = Object.entries(cantidades).map(([sku, cantidad]) => ({ sku, cantidad }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(datos));
    } catch {
      // Sin localStorage (modo privado, cuota llena) la cotización vive solo en esta visita.
    }
  }, [cantidades]);

  const agregar = useCallback((nuevas: Cantidades) => {
    setCantidades((prev) => {
      const next = { ...prev };
      for (const [sku, n] of Object.entries(nuevas)) {
        const total = limpiar((next[sku] ?? 0) + n);
        if (total > 0) next[sku] = total;
      }
      return next;
    });
  }, []);

  const cambiarCantidad = useCallback((sku: string, cantidad: number) => {
    setCantidades((prev) => {
      const next = { ...prev };
      const n = limpiar(cantidad);
      if (n > 0) next[sku] = n;
      else delete next[sku];
      return next;
    });
  }, []);

  const quitarProducto = useCallback((productoId: string) => {
    setCantidades((prev) =>
      Object.fromEntries(
        Object.entries(prev).filter(([sku]) => buscarSku(sku)?.producto.id !== productoId)
      )
    );
  }, []);

  const vaciar = useCallback(() => setCantidades({}), []);

  const lineas = useMemo<LineaCotizacion[]>(
    () =>
      Object.entries(cantidades)
        .flatMap(([sku, cantidad]) => {
          const encontrado = buscarSku(sku);
          return encontrado
            ? [{ ...encontrado, cantidad, precio: precioVigente(encontrado.variante) }]
            : [];
        })
        .sort(
          (a, b) =>
            a.producto.id.localeCompare(b.producto.id) ||
            compararTallas(a.variante.talla, b.variante.talla)
        ),
    [cantidades]
  );

  const value = useMemo(
    () => ({
      lineas,
      agregar,
      cambiarCantidad,
      quitarProducto,
      vaciar,
      totalUnidades: lineas.reduce((s, l) => s + l.cantidad, 0),
      totalPrecio: lineas.reduce((s, l) => s + l.cantidad * l.precio, 0),
    }),
    [lineas, agregar, cambiarCantidad, quitarProducto, vaciar]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
