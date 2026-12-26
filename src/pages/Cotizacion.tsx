import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Mail, MessageCircle, Trash2 } from 'lucide-react';
import ProductImage from '../components/product/ProductImage';
import Cantidad from '../components/ui/Cantidad';
import { boton } from '../components/ui/boton';
import { CONTACTO_EMAIL, EMAIL_ENLACE_MAX, WHATSAPP_ENLACE_MAX, enlaceWhatsApp } from '../config';
import { useCart } from '../context/useCart';
import { useTitulo } from '../hooks/useTitulo';
import { agruparPorProducto, redactarCotizacion, redactarParaEnlace, type DatosContacto } from '../utils/cotizacion';
import { formatCLP, plural } from '../utils/format';

const CAMPOS = [
  { id: 'nombre', etiqueta: 'Nombre', autoComplete: 'name' },
  { id: 'empresa', etiqueta: 'Empresa', autoComplete: 'organization' },
  { id: 'ciudad', etiqueta: 'Ciudad o faena de entrega', autoComplete: 'address-level2' },
] as const;

const esMovil = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

export default function Cotizacion() {
  useTitulo('Cotización');
  const { lineas, cambiarCantidad, quitarProducto, vaciar, totalUnidades, totalPrecio } = useCart();
  const [datos, setDatos] = useState<DatosContacto>({ nombre: '', empresa: '', ciudad: '', comentario: '' });
  const [copia, setCopia] = useState<'' | 'ok' | 'error'>('');

  if (lineas.length === 0) {
    return (
      <div className="contenedor py-24">
        <h1 className="text-4xl sm:text-5xl">Tu cotización está vacía</h1>
        <p className="mt-4 text-lg text-acero">Elige una prenda, indica cuántas necesitas por talla y aparecerá aquí.</p>
        <Link to="/catalogo" className={boton('naranja', 'mt-8')}>Ver catálogo</Link>
      </div>
    );
  }

  const whatsapp = redactarParaEnlace(lineas, datos, WHATSAPP_ENLACE_MAX);
  const correo = redactarParaEnlace(lineas, datos, EMAIL_ENLACE_MAX);
  const incompleto = whatsapp.detalle === 'minimo' || correo.detalle === 'minimo';

  const asunto = encodeURIComponent(`Solicitud de cotización, ${plural(totalUnidades, 'prenda', 'prendas')}`);
  const cuerpo = encodeURIComponent(correo.texto);
  // En el celular mailto abre la app de correo. En el computador se usa Gmail web,
  // porque muchos equipos no tienen un programa de correo configurado.
  const enlaceCorreo = esMovil
    ? `mailto:${CONTACTO_EMAIL}?subject=${asunto}&body=${cuerpo}`
    : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACTO_EMAIL)}&su=${asunto}&body=${cuerpo}`;

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(redactarCotizacion(lineas, datos));
      setCopia('ok');
    } catch {
      setCopia('error');
    }
  };

  const cambiarDato = (id: keyof DatosContacto, valor: string) => {
    setCopia('');
    setDatos((prev) => ({ ...prev, [id]: valor }));
  };

  return (
    <div className="contenedor py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-4xl sm:text-6xl">Tu cotización</h1>
        <button type="button" onClick={() => window.confirm('¿Vaciar toda la cotización?') && vaciar()} className="py-2 font-semibold underline underline-offset-4">
          Vaciar cotización
        </button>
      </div>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
        <ul className="border-t border-borde">
          {agruparPorProducto(lineas).map(({ producto, lineas: tallas }) => (
            <li key={producto.id} className="grid grid-cols-[4rem_minmax(0,1fr)] gap-3 border-b border-borde py-6 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-6">
              <ProductImage producto={producto} mini className="h-24 w-full sm:h-32" />
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-lg font-bold tracking-normal [font-stretch:100%]">
                    <Link to={`/producto/${producto.id}`} className="hover:underline underline-offset-4">{producto.nombre}</Link>
                  </h2>
                  <button
                    type="button"
                    onClick={() => quitarProducto(producto.id)}
                    aria-label={`Quitar ${producto.nombre}`}
                    className="-mr-3 -mt-2 grid size-11 shrink-0 place-items-center rounded text-acero hover:bg-niebla hover:text-tinta"
                  >
                    <Trash2 size={18} aria-hidden="true" />
                  </button>
                </div>
                <ul className="mt-2 space-y-3">
                  {tallas.map((l) => (
                    <li key={l.variante.sku} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="w-10 font-semibold sm:w-14">{l.variante.talla ?? 'Única'}</span>
                      <Cantidad
                        valor={l.cantidad}
                        etiqueta={`${producto.nombre}, talla ${l.variante.talla ?? 'única'}`}
                        conservarAlVaciar
                        onCambio={(n) => cambiarCantidad(l.variante.sku, n)}
                      />
                      <span className="ml-auto font-bold tabular-nums">{formatCLP(l.precio * l.cantidad)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        <section aria-labelledby="titulo-envio" className="bg-niebla p-5 sm:p-7 lg:sticky lg:top-28 lg:self-start">
          <h2 id="titulo-envio" className="sr-only">Enviar cotización</h2>
          <p className="flex flex-wrap items-baseline justify-between gap-x-4">
            <span>{plural(totalUnidades, 'prenda', 'prendas')}</span>
            <span className="text-3xl font-extrabold tabular-nums">{formatCLP(totalPrecio)}</span>
          </p>
          <p className="mt-1 text-sm text-acero">Total referencial. Confirmamos precio final, impuestos, stock y despacho.</p>

          <div className="mt-6 grid gap-4">
            {CAMPOS.map((c) => (
              <label key={c.id} className="block">
                <span className="mb-1 block text-sm font-semibold">{c.etiqueta} <span className="font-normal text-acero">(opcional)</span></span>
                <input className="campo" autoComplete={c.autoComplete} maxLength={80} value={datos[c.id]} onChange={(e) => cambiarDato(c.id, e.target.value)} />
              </label>
            ))}
            <label className="block">
              <span className="mb-1 block text-sm font-semibold">Comentario <span className="font-normal text-acero">(opcional)</span></span>
              <textarea className="campo" rows={2} maxLength={300} value={datos.comentario} onChange={(e) => cambiarDato('comentario', e.target.value)} />
            </label>
          </div>

          <div className="mt-6 grid gap-3">
            <a href={enlaceWhatsApp(whatsapp.texto)} target="_blank" rel="noopener noreferrer" className={boton('naranja')}>
              <MessageCircle size={20} aria-hidden="true" />
              Enviar por WhatsApp
            </a>
            <a href={enlaceCorreo} {...(esMovil ? {} : { target: '_blank', rel: 'noopener noreferrer' })} className={boton('linea')}>
              <Mail size={20} aria-hidden="true" />
              Enviar por correo
            </a>
            <button type="button" onClick={copiar} className="flex min-h-11 items-center justify-center gap-2 font-semibold underline underline-offset-4">
              <Copy size={18} aria-hidden="true" />
              Copiar cotización
            </button>
            <p aria-live="polite" className="text-center text-sm">
              {copia === 'ok' && 'Cotización copiada. Pégala donde quieras enviarla.'}
              {copia === 'error' && 'El navegador no permitió copiar. Envíala por WhatsApp o correo.'}
            </p>
            {incompleto && (
              <p className="text-sm font-semibold">
                Es una cotización larga y puede no caber completa en el enlace. Cópiala y pégala en el mensaje.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
