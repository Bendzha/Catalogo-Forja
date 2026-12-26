import { productos, type Producto, type Variante } from '../data/productos';
import { normalizar } from './format';

const ORDEN_LETRAS = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];

/** Las tallas de letra van primero (XS a XXXL) y luego las numéricas de menor a mayor. */
function posicionTalla(talla: string | null): number {
  if (!talla) return 9999;
  const letra = ORDEN_LETRAS.indexOf(talla);
  if (letra !== -1) return letra;
  const numero = Number(talla);
  return Number.isFinite(numero) ? 100 + numero : 9998;
}

export const compararTallas = (a: string | null, b: string | null) =>
  posicionTalla(a) - posicionTalla(b);

export const ordenarPorTalla = (variantes: Variante[]) =>
  [...variantes].sort((a, b) => compararTallas(a.talla, b.talla));

export function rangoTallas(producto: Producto): string {
  const tallas = ordenarPorTalla(producto.variantes)
    .map((v) => v.talla)
    .filter((t): t is string => Boolean(t));
  if (tallas.length === 0) return 'Talla única';
  if (tallas.length === 1) return `Talla ${tallas[0]}`;
  return `Tallas ${tallas[0]} a ${tallas[tallas.length - 1]}`;
}

/** La lista trae precios 2026 y 2027: se usa el que corresponde al año en curso. */
export const precioVigente = (v: Variante, anio = new Date().getFullYear()) =>
  anio >= 2027 ? v.precio2027 : v.precio2026;

export function rangoPrecio(producto: Producto) {
  const precios = producto.variantes.map((v) => precioVigente(v));
  return { min: Math.min(...precios), max: Math.max(...precios) };
}

const NOMBRES_CATEGORIA: Record<string, string> = {
  Blusa: 'Blusas',
  Buzo: 'Buzos',
  Camisa: 'Camisas',
  Chaleco: 'Chalecos',
  Chaqueta: 'Chaquetas',
  Geólogo: 'Geólogos',
  Micropolar: 'Micropolares',
  Pantalón: 'Pantalones',
  Parka: 'Parkas',
  Pijama: 'Pijamas térmicos',
  Polera: 'Poleras',
  Polerón: 'Polerones',
};

export const nombreCategoria = (categoria: string) => NOMBRES_CATEGORIA[categoria] ?? categoria;

export const categoriasConTotal = [...new Set(productos.map((p) => p.categoria))]
  .sort((a, b) => a.localeCompare(b, 'es'))
  .map((id) => ({
    id,
    nombre: nombreCategoria(id),
    total: productos.filter((p) => p.categoria === id).length,
  }));

export const todasLasTallas = [
  ...new Set(productos.flatMap((p) => p.variantes.map((v) => v.talla))),
]
  .filter((t): t is string => Boolean(t))
  .sort(compararTallas);

export const buscarProducto = (id: string | undefined) => productos.find((p) => p.id === id);

const porSku = new Map(
  productos.flatMap((producto) =>
    producto.variantes.map((variante) => [variante.sku, { producto, variante }] as const)
  )
);

export const buscarSku = (sku: string) => porSku.get(sku);

export interface Filtros {
  categoria: string;
  genero: string;
  talla: string;
  q: string;
  orden: string;
}

/** Lee los filtros de la URL e ignora los valores que no existen en el catálogo. */
export function leerFiltros(params: URLSearchParams): Filtros {
  const valido = (clave: string, opciones: string[]) => {
    const valor = params.get(clave) ?? '';
    return opciones.includes(valor) ? valor : '';
  };
  return {
    categoria: valido('categoria', categoriasConTotal.map((c) => c.id)),
    genero: valido('genero', ['Hombre', 'Mujer']),
    talla: valido('talla', todasLasTallas),
    orden: valido('orden', ['menor', 'mayor']),
    q: params.get('q') ?? '',
  };
}

export function filtrarProductos({ categoria, genero, talla, q, orden }: Filtros): Producto[] {
  const palabras = normalizar(q).split(/\s+/).filter(Boolean);

  const lista = productos.filter((p) => {
    if (categoria && p.categoria !== categoria) return false;
    // Lo unisex también le sirve a quien busca hombre o mujer.
    if (genero && p.genero !== genero && p.genero !== 'Unisex') return false;
    if (talla && !p.variantes.some((v) => v.talla === talla)) return false;
    if (palabras.length === 0) return true;
    const texto = normalizar(
      [p.nombre, p.categoria, p.genero, p.color, p.descripcion, ...p.variantes.map((v) => v.sku)].join(' ')
    );
    return palabras.every((palabra) => texto.includes(palabra));
  });

  if (orden === 'menor') return lista.sort((a, b) => rangoPrecio(a).min - rangoPrecio(b).min);
  if (orden === 'mayor') return lista.sort((a, b) => rangoPrecio(b).max - rangoPrecio(a).max);
  // Por defecto, los productos con foto aparecen primero.
  return lista.sort((a, b) => Number(!a.imagen) - Number(!b.imagen));
}
