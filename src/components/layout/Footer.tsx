import { Link } from 'react-router-dom';
import { CONTACTO_EMAIL, EMPRESA, enlaceWhatsApp } from '../../config';

const ENLACE = 'inline-block py-1.5 underline-offset-4 hover:underline';

export default function Footer() {
  return (
    <footer className="sobre-tinta mt-auto bg-tinta text-white">
      <div className="contenedor grid gap-10 py-12 sm:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-black [font-stretch:115%]">{EMPRESA.nombre}</p>
          <p className="mt-1 text-white/80">{EMPRESA.bajada}. Ropa de trabajo para minería y telecomunicaciones.</p>
        </div>
        <ul>
          <li><Link className={ENLACE} to="/catalogo">Catálogo</Link></li>
          <li><Link className={ENLACE} to="/cotizacion">Cotización</Link></li>
          <li><Link className={ENLACE} to="/#como-cotizar">Cómo cotizar</Link></li>
        </ul>
        <ul>
          <li><a className={ENLACE} href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer">WhatsApp {EMPRESA.telefono}</a></li>
          <li><a className={`${ENLACE} break-all`} href={`mailto:${CONTACTO_EMAIL}`}>{CONTACTO_EMAIL}</a></li>
          <li className="py-1.5 text-white/80">{EMPRESA.horario}</li>
        </ul>
      </div>
    </footer>
  );
}
