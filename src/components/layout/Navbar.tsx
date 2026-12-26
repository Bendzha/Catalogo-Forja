import { Link, NavLink } from 'react-router-dom';
import { ClipboardList } from 'lucide-react';
import { useCart } from '../../context/useCart';
import { EMPRESA } from '../../config';
import { plural } from '../../utils/format';

const ENLACE = 'px-3 py-2.5 font-semibold underline-offset-8 decoration-2 hover:underline';

export default function Navbar() {
  const { totalUnidades } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-borde bg-white">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:bg-white focus:p-3">
        Saltar al contenido
      </a>
      <div className="contenedor flex h-16 items-center justify-between gap-3 sm:h-20">
        <Link to="/" className="flex items-center gap-3" aria-label={`${EMPRESA.nombre} ${EMPRESA.bajada}, inicio`}>
          <img src={EMPRESA.logo} alt="" width={220} height={170} className="h-9 w-auto sm:h-12" />
          <span className="leading-none">
            <span className="block text-xl font-black tracking-tight [font-stretch:115%] sm:text-2xl">{EMPRESA.nombre}</span>
            <span className="mt-1 hidden text-sm font-semibold text-cielo-hondo sm:block">{EMPRESA.bajada}</span>
          </span>
        </Link>

        <nav aria-label="Principal" className="flex items-center gap-1 sm:gap-3">
          <NavLink to="/catalogo" className={({ isActive }) => `${ENLACE} ${isActive ? 'underline' : ''}`}>
            Catálogo
          </NavLink>
          <Link to="/#contacto" className={`${ENLACE} hidden md:block`}>
            Contacto
          </Link>
          <Link
            to="/cotizacion"
            aria-label={`Cotización, ${plural(totalUnidades, 'prenda', 'prendas')}`}
            className="flex min-h-11 items-center gap-2 rounded-md bg-tinta px-3.5 font-bold text-white hover:bg-[#1d3a50] sm:px-5"
          >
            <ClipboardList size={20} aria-hidden="true" />
            <span className="hidden sm:inline">Cotización</span>
            {totalUnidades > 0 && (
              <span className="rounded bg-naranja px-1.5 py-0.5 text-sm tabular-nums text-tinta">{totalUnidades}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
