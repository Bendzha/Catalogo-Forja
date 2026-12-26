import { categoriasConTotal, todasLasTallas, type Filtros } from '../../utils/catalogo';

interface FilterBarProps {
  filtros: Filtros;
  onCambio: (cambio: Partial<Filtros>) => void;
}

const GENEROS = [
  { id: '', nombre: 'Todos' },
  { id: 'Hombre', nombre: 'Hombre' },
  { id: 'Mujer', nombre: 'Mujer' },
];

export default function FilterBar({ filtros, onCambio }: FilterBarProps) {
  const total = categoriasConTotal.reduce((s, c) => s + c.total, 0);

  return (
    <div className="flex flex-col gap-7">
      <fieldset>
        <legend className="mb-2 font-bold">Prenda</legend>
        <div className="grid grid-cols-2 gap-x-4 lg:grid-cols-1">
          {[{ id: '', nombre: 'Todas', total }, ...categoriasConTotal].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filtros.categoria === c.id}
              onClick={() => onCambio({ categoria: c.id })}
              className="flex min-h-10 items-center justify-between gap-2 rounded px-2.5 text-left hover:bg-niebla aria-pressed:bg-tinta aria-pressed:font-bold aria-pressed:text-white"
            >
              {c.nombre}
              <span className="text-sm tabular-nums opacity-75">{c.total}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 font-bold">Corte</legend>
        <div className="grid grid-cols-3 overflow-hidden rounded-md border border-[#7d919e]">
          {GENEROS.map((g) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={filtros.genero === g.id}
              onClick={() => onCambio({ genero: g.id })}
              className="min-h-11 text-sm hover:bg-niebla aria-pressed:bg-tinta aria-pressed:font-bold aria-pressed:text-white"
            >
              {g.nombre}
            </button>
          ))}
        </div>
        <p className="mt-2 text-sm text-acero">Hombre y Mujer incluyen las prendas unisex.</p>
      </fieldset>

      <label className="block">
        <span className="mb-2 block font-bold">Talla</span>
        <select className="campo" value={filtros.talla} onChange={(e) => onCambio({ talla: e.target.value })}>
          <option value="">Todas las tallas</option>
          {todasLasTallas.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
