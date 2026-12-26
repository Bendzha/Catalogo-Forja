import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import type { Producto } from '../data/productos';
import { productos } from '../data/productos';
import ProductGrid from '../components/product/ProductGrid';
import ProductImage from '../components/product/ProductImage';
import Cantidad from '../components/ui/Cantidad';
import { boton } from '../components/ui/boton';
import { useCart } from '../context/useCart';
import { useTitulo } from '../hooks/useTitulo';
import { buscarProducto, nombreCategoria, ordenarPorTalla, precioVigente, rangoPrecio } from '../utils/catalogo';
import { formatCLP, plural } from '../utils/format';
import NotFound from './NotFound';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const producto = buscarProducto(id);
  if (!producto) {
    return <NotFound titulo="No encontramos esa prenda" texto="Puede que el enlace esté incompleto o que ya no esté en el catálogo." />;
  }
  // La key reinicia las cantidades al pasar de un producto a otro.
  return <Ficha key={producto.id} producto={producto} />;
}

function Ficha({ producto }: { producto: Producto }) {
  useTitulo(producto.nombre);
  const { agregar } = useCart();
  const [cantidades, setCantidades] = useState<Record<string, number>>({});
  const [agregadas, setAgregadas] = useState(0);

  const variantes = ordenarPorTalla(producto.variantes);
  const { min, max } = rangoPrecio(producto);
  const unidades = variantes.reduce((s, v) => s + (cantidades[v.sku] ?? 0), 0);
  const subtotal = variantes.reduce((s, v) => s + (cantidades[v.sku] ?? 0) * precioVigente(v), 0);
  const detalles = producto.descripcion.split('\n');
  const relacionados = productos
    .filter((p) => p.id !== producto.id && p.categoria === producto.categoria)
    .sort((a, b) => Number(!a.imagen) - Number(!b.imagen))
    .slice(0, 4);

  const enviar = () => {
    agregar(cantidades);
    setAgregadas(unidades);
    setCantidades({});
  };

  return (
    <div className="contenedor py-6 sm:py-10">
      <nav aria-label="Ruta" className="text-sm">
        <ol className="flex flex-wrap gap-x-2">
          <li><Link to="/catalogo" className="inline-block py-2 underline underline-offset-4">Catálogo</Link></li>
          <li aria-hidden="true" className="py-2 text-acero">/</li>
          <li>
            <Link to={`/catalogo?categoria=${encodeURIComponent(producto.categoria)}`} className="inline-block py-2 underline underline-offset-4">
              {nombreCategoria(producto.categoria)}
            </Link>
          </li>
        </ol>
      </nav>

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-square border border-borde bg-white lg:aspect-[5/6]">
            <ProductImage producto={producto} className="absolute inset-0 h-full w-full p-8 sm:p-12" prioridad />
          </div>
        </div>

        <div>
          <h1 className="text-3xl sm:text-4xl">{producto.nombre}</h1>
          <p className="mt-4 text-3xl font-bold tabular-nums">
            {formatCLP(min)}
            {max > min && ` a ${formatCLP(max)}`}
          </p>
          <p className="mt-1 text-sm text-acero">
            Precio referencial por unidad. Lo confirmamos junto con el stock al cotizar.
          </p>

          <section className="mt-8" aria-labelledby="titulo-tallas">
            <h2 id="titulo-tallas" className="text-xl">¿Cuántas de cada talla?</h2>
            <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-x-4 gap-y-5">
              {variantes.map((v) => (
                <li key={v.sku}>
                  <p className="mb-1.5 flex justify-between pr-2 font-bold">
                    {v.talla ?? 'Única'}
                    {max > min && <span className="text-sm font-normal text-acero tabular-nums">{formatCLP(precioVigente(v))}</span>}
                  </p>
                  <Cantidad
                    valor={cantidades[v.sku] ?? 0}
                    etiqueta={`talla ${v.talla ?? 'única'}`}
                    onCambio={(n) => {
                      setAgregadas(0);
                      setCantidades((prev) => ({ ...prev, [v.sku]: n }));
                    }}
                  />
                </li>
              ))}
            </ul>

            <button type="button" disabled={unidades === 0} onClick={enviar} className={boton('naranja', 'mt-7 w-full')}>
              {unidades === 0
                ? 'Indica al menos una talla'
                : `Agregar ${plural(unidades, 'prenda', 'prendas')} por ${formatCLP(subtotal)}`}
            </button>
            <div aria-live="polite">
              {agregadas > 0 && (
                <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 bg-niebla p-4 font-semibold">
                  <Check size={20} aria-hidden="true" className="text-cielo-hondo" />
                  {agregadas === 1 ? 'Agregaste 1 prenda.' : `Agregaste ${agregadas} prendas.`}
                  <Link to="/cotizacion" className="font-bold underline underline-offset-4">Ver cotización</Link>
                </p>
              )}
            </div>
          </section>

          <section className="mt-10 border-t border-borde pt-7">
            <h2 className="text-xl">Detalles</h2>
            <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 leading-relaxed marker:text-cielo">
              <li>Corte {producto.genero.toLowerCase()}</li>
              {producto.color && <li>Color {producto.color.toLowerCase()}</li>}
              {detalles.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <details className="mt-6">
              <summary className="py-2 font-semibold">Códigos SKU por talla</summary>
              <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-sm tabular-nums text-acero sm:grid-cols-3">
                {variantes.map((v) => (
                  <li key={v.sku}>{v.talla ?? 'Única'}: {v.sku}</li>
                ))}
              </ul>
            </details>
          </section>
        </div>
      </div>

      {relacionados.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-7 text-2xl sm:text-3xl">Más {nombreCategoria(producto.categoria).toLowerCase()}</h2>
          <ProductGrid productos={relacionados} />
        </section>
      )}
    </div>
  );
}
