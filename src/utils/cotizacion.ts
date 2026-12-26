import type { Producto, Variante } from '../data/productos';
import { formatCLP, plural } from './format';

export interface LineaCotizacion {
  producto: Producto;
  variante: Variante;
  cantidad: number;
  precio: number;
}

export interface GrupoCotizacion {
  producto: Producto;
  lineas: LineaCotizacion[];
}

export interface DatosContacto {
  nombre: string;
  empresa: string;
  ciudad: string;
  comentario: string;
}

export function agruparPorProducto(lineas: LineaCotizacion[]): GrupoCotizacion[] {
  const grupos = new Map<string, GrupoCotizacion>();
  for (const linea of lineas) {
    const grupo = grupos.get(linea.producto.id) ?? { producto: linea.producto, lineas: [] };
    grupo.lineas.push(linea);
    grupos.set(linea.producto.id, grupo);
  }
  return [...grupos.values()];
}

type Detalle = 'completo' | 'tallas' | 'minimo';

export function redactarCotizacion(
  lineas: LineaCotizacion[],
  datos: DatosContacto,
  detalle: Detalle = 'completo'
): string {
  const unidades = lineas.reduce((s, l) => s + l.cantidad, 0);
  const total = lineas.reduce((s, l) => s + l.cantidad * l.precio, 0);
  const grupos = agruparPorProducto(lineas);

  const partes = ['Hola, quisiera cotizar lo siguiente:', ''];

  if (detalle === 'minimo') {
    partes.push(`${plural(grupos.length, 'producto', 'productos')}. Envío el detalle en el próximo mensaje.`, '');
  } else {
    grupos.forEach(({ producto, lineas: tallas }, i) => {
      partes.push(`${i + 1}. ${producto.nombre}`);
      if (detalle === 'completo') {
        for (const l of tallas) {
          partes.push(
            `   Talla ${l.variante.talla ?? 'única'}: ${l.cantidad} u. a ${formatCLP(l.precio)} (SKU ${l.variante.sku})`
          );
        }
      } else {
        partes.push(`   ${tallas.map((l) => `${l.variante.talla ?? 'única'} x${l.cantidad}`).join(', ')}`);
      }
    });
    partes.push('');
  }

  partes.push(`Total: ${plural(unidades, 'prenda', 'prendas')}, ${formatCLP(total)} referencial`);

  const contacto = [
    datos.nombre.trim() && `Nombre: ${datos.nombre.trim()}`,
    datos.empresa.trim() && `Empresa: ${datos.empresa.trim()}`,
    datos.ciudad.trim() && `Entrega en: ${datos.ciudad.trim()}`,
    datos.comentario.trim() && `Comentario: ${datos.comentario.trim()}`,
  ].filter((x): x is string => Boolean(x));
  if (contacto.length) partes.push('', ...contacto);

  return partes.join('\n');
}

/** Usa la versión más detallada que quepa en el enlace sin que se corte. */
export function redactarParaEnlace(lineas: LineaCotizacion[], datos: DatosContacto, maximo: number) {
  for (const detalle of ['completo', 'tallas'] as const) {
    const texto = redactarCotizacion(lineas, datos, detalle);
    if (encodeURIComponent(texto).length <= maximo) return { texto, detalle };
  }
  return { texto: redactarCotizacion(lineas, datos, 'minimo'), detalle: 'minimo' as const };
}
