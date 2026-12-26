import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import FilterBar from '../components/product/FilterBar';
import ProductGrid from '../components/product/ProductGrid';
import { boton } from '../components/ui/boton';
import { useTitulo } from '../hooks/useTitulo';
import { filtrarProductos, leerFiltros, nombreCategoria, type Filtros } from '../utils/catalogo';
import { plural } from '../utils/format';

function SelectorOrden({ valor, onCambio }: { valor: string; onCambio: (orden: string) => void }) {
  return (
    <select className="campo" value={valor} onChange={(e) => onCambio(e.target.value)}>
      <option value="">Orden del catálogo</option>
      <option value="menor">Menor precio</option>
      <option value="mayor">Mayor precio</option>
    </select>
  );
}

export default function Catalogo() {
  // Los filtros viven en la URL: se pueden compartir y no se pierden al volver atrás.
  const [params, setParams] = useSearchParams();
  const [abierto, setAbierto] = useState(false);

  const filtros = useMemo(() => leerFiltros(params), [params]);
  const lista = useMemo(() => filtrarProductos(filtros), [filtros]);
  const activos = [filtros.categoria, filtros.genero, filtros.talla].filter(Boolean).length;
  const titulo = filtros.categoria ? nombreCategoria(filtros.categoria) : 'Catálogo';
  useTitulo(titulo);

  const cambiar = (cambio: Partial<Filtros>) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [k, v] of Object.entries(cambio)) {
          if (v) next.set(k, v);
          else next.delete(k);
        }
        return next;
      },
      { replace: true }
    );

  const limpiar = () => setParams({}, { replace: true });

  return (
    <div className="contenedor py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <h1 className="text-4xl sm:text-6xl">{titulo}</h1>
          <p className="mt-3 text-acero" aria-live="polite">
            {plural(lista.length, 'modelo', 'modelos')}
            {filtros.q && ` para “${filtros.q}”`}
          </p>
        </div>
        <div className="flex w-full gap-3 md:w-auto">
          <label className="relative min-w-0 flex-1 md:w-80">
            <span className="sr-only">Buscar en el catálogo</span>
            <Search size={18} aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-acero" />
            <input
              type="search"
              value={filtros.q}
              onChange={(e) => cambiar({ q: e.target.value })}
              placeholder="Prenda, tela o SKU"
              className="campo pl-10"
            />
          </label>
          <label className="hidden sm:block">
            <span className="sr-only">Ordenar</span>
            <SelectorOrden valor={filtros.orden} onCambio={(orden) => cambiar({ orden })} />
          </label>
          <button
            type="button"
            aria-expanded={abierto}
            aria-controls="filtros"
            onClick={() => setAbierto((v) => !v)}
            className="flex min-h-11 items-center gap-2 rounded-md border border-[#7d919e] px-4 font-semibold lg:hidden"
          >
            <SlidersHorizontal size={18} aria-hidden="true" />
            Filtros{activos > 0 && ` (${activos})`}
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-10 lg:mt-12 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside id="filtros" aria-label="Filtros" className={`${abierto ? '' : 'hidden'} lg:block`}>
          <label className="mb-7 block sm:hidden">
            <span className="mb-2 block font-bold">Ordenar por</span>
            <SelectorOrden valor={filtros.orden} onCambio={(orden) => cambiar({ orden })} />
          </label>
          <FilterBar filtros={filtros} onCambio={cambiar} />
          {activos > 0 && (
            <button type="button" onClick={limpiar} className="mt-5 py-2 font-semibold underline underline-offset-4">
              Quitar filtros
            </button>
          )}
          <button type="button" onClick={() => setAbierto(false)} className={boton('tinta', 'mt-6 w-full lg:hidden')}>
            Ver {plural(lista.length, 'modelo', 'modelos')}
          </button>
        </aside>

        {lista.length > 0 ? (
          <section aria-labelledby="titulo-prendas">
            <h2 id="titulo-prendas" className="sr-only">Prendas</h2>
            <ProductGrid productos={lista} className="md:grid-cols-3" />
          </section>
        ) : (
          <div className="py-10">
            <h2 className="text-2xl">Ninguna prenda coincide con esa búsqueda</h2>
            <p className="mt-2 text-acero">Prueba con otra palabra o quita alguno de los filtros.</p>
            <button type="button" onClick={limpiar} className={boton('naranja', 'mt-6')}>
              Ver todo el catálogo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
