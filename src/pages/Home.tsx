import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { productos, type Producto } from '../data/productos';
import ProductGrid from '../components/product/ProductGrid';
import Cinta from '../components/ui/Cinta';
import { boton } from '../components/ui/boton';
import { CONTACTO_EMAIL, EMPRESA, enlaceWhatsApp } from '../config';
import { useTitulo } from '../hooks/useTitulo';
import { buscarProducto, categoriasConTotal, rangoPrecio } from '../utils/catalogo';
import { formatCLP, plural } from '../utils/format';

const elegir = (ids: string[]) =>
  ids.map(buscarProducto).filter((p): p is Producto => Boolean(p));

// Prendas formadas en la portada. El alto es relativo al de la fila (--fila);
// en celulares se muestran solo las tres primeras.
const FORMACION = [
  { id: 'prod-023', clase: 'h-[66%]' },
  { id: 'prod-033', clase: 'h-full' },
  { id: 'prod-024', clase: 'h-[74%]' },
  { id: 'prod-019', clase: 'h-[80%] hidden sm:block' },
  { id: 'prod-037', clase: 'h-[60%] hidden sm:block' },
];

const DESTACADOS = elegir(['prod-040', 'prod-009', 'prod-017', 'prod-006']);

const VITRINA = [
  { categoria: 'Parka', imagen: 'prod-023', clase: 'col-span-2 bg-naranja', foto: 'w-1/2' },
  { categoria: 'Pantalón', imagen: 'prod-020', clase: 'bg-niebla', foto: 'w-2/5' },
  { categoria: 'Camisa', imagen: 'prod-005', clase: 'bg-niebla', foto: 'w-3/5' },
  { categoria: 'Polera', imagen: 'prod-039', clase: 'bg-niebla', foto: 'w-3/5' },
  { categoria: 'Buzo', imagen: 'prod-033', clase: 'bg-niebla', foto: 'w-1/3' },
  { categoria: 'Chaqueta', imagen: 'prod-010', clase: 'col-span-2 bg-cielo', foto: 'w-1/2' },
];

const CLIENTES = 'Equans, Movistar, CGE, ENEL, Minera Escondida, Collahuasi y El Abra';

const CIFRAS = [
  { valor: '15 años', texto: 'liderando operaciones logísticas críticas' },
  { valor: '3.000 m²', texto: 'de centro de distribución a cargo' },
  { valor: '+$600 MM', texto: 'en inventario gestionado, con trazabilidad en SAP' },
];

const PASOS = [
  { titulo: 'Elige las prendas', texto: 'Busca por tipo de prenda, corte o talla. Cada ficha muestra materiales y precio.' },
  { titulo: 'Indica cuántas por talla', texto: 'Anota las cantidades de toda la cuadrilla en una sola pantalla.' },
  { titulo: 'Envía la cotización', texto: 'Sale lista por WhatsApp o correo. Te confirmamos stock, precio final y entrega.' },
];

export default function Home() {
  useTitulo();
  const enVitrina = new Set(VITRINA.map((v) => v.categoria));
  const resto = categoriasConTotal.filter((c) => !enVitrina.has(c.id));

  return (
    <>
      <section className="overflow-hidden bg-cielo">
        <div className="contenedor pt-10 sm:pt-14">
          <h1 className="text-[clamp(2.35rem,6.7vw,6.1rem)] font-black leading-[0.98] tracking-[-0.03em]">
            <span className="block">Viste a tu cuadrilla.</span>
            <span className="block">Que la faena no pare.</span>
          </h1>
          <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-8 lg:mt-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div className="lg:self-center lg:pb-10">
              <p className="max-w-md text-lg font-medium leading-relaxed sm:text-xl">
                Ropa de trabajo para minería y telecomunicaciones: {productos.length} modelos, desde
                primera capa hasta parkas de alta visibilidad.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/catalogo" className={boton('naranja')}>
                  Ver catálogo
                </Link>
                <a href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer" className={boton('linea')}>
                  <MessageCircle size={20} aria-hidden="true" />
                  Escribir por WhatsApp
                </a>
              </div>
            </div>

            <ul className="relative z-10 -mb-5 flex h-(--fila) items-end self-end justify-center [--fila:min(60vw,15rem)] sm:[--fila:min(46vw,20rem)] lg:-mb-8 lg:justify-end lg:[--fila:min(29vw,26.5rem,max(20rem,54vh))]">
              {FORMACION.map(({ id, clase }) => {
                const p = buscarProducto(id);
                if (!p?.imagen) return null;
                return (
                  <li
                    key={id}
                    className={`${clase} relative shrink-0 focus-within:z-10 hover:z-10 not-first:ml-[calc(var(--fila)*-0.16)]`}
                  >
                    <Link
                      to={`/producto/${id}`}
                      className="group relative block h-full transition-transform duration-300 hover:-translate-y-3 focus-visible:-translate-y-3"
                    >
                      <img src={p.imagen} alt={p.nombre} className="h-full w-auto max-w-none object-contain" />
                      <span className="pointer-events-none absolute bottom-6 left-1/2 w-max max-w-52 -translate-x-1/2 rounded bg-white px-3 py-2 text-sm font-semibold leading-snug opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        {p.nombre}
                        <span className="block font-normal">{formatCLP(rangoPrecio(p).min)}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <Cinta />
      </section>

      <section className="contenedor py-16 sm:py-24">
        <h2 className="text-3xl sm:text-5xl">¿Qué necesita tu equipo?</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
          {VITRINA.map((v) => {
            const cat = categoriasConTotal.find((c) => c.id === v.categoria);
            const foto = buscarProducto(v.imagen)?.imagen;
            if (!cat) return null;
            return (
              <li key={v.categoria} className={v.clase}>
                <Link
                  to={`/catalogo?categoria=${encodeURIComponent(cat.id)}`}
                  className="group relative block h-56 overflow-hidden p-4 sm:h-80 sm:p-6"
                >
                  <span className="relative z-10 block text-xl font-extrabold [font-stretch:112%] group-hover:underline underline-offset-4 sm:text-2xl">
                    {cat.nombre}
                  </span>
                  <span className="relative z-10 block text-sm sm:text-base">{plural(cat.total, 'modelo', 'modelos')}</span>
                  {foto && (
                    <img
                      src={foto}
                      alt=""
                      loading="lazy"
                      className={`absolute -bottom-6 right-3 max-h-[82%] ${v.foto} object-contain object-bottom sm:right-6`}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
          <span className="text-acero">También tenemos</span>
          {resto.map((c) => (
            <Link
              key={c.id}
              to={`/catalogo?categoria=${encodeURIComponent(c.id)}`}
              className="py-2 font-semibold underline decoration-borde decoration-2 underline-offset-4 hover:decoration-tinta"
            >
              {c.nombre}
            </Link>
          ))}
        </p>
      </section>

      <section className="contenedor pb-16 sm:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl">Para el terreno y para la oficina</h2>
          <Link to="/catalogo" className="py-2 font-bold underline decoration-2 underline-offset-4">
            Ver los {productos.length} modelos
          </Link>
        </div>
        <div className="mt-8">
          <ProductGrid productos={DESTACADOS} />
        </div>
      </section>

      <section className="sobre-tinta bg-tinta text-white">
        <div className="contenedor grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-3xl sm:text-5xl">Sé lo que cuesta una faena parada por falta de stock.</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              Soy {EMPRESA.responsable}, ingeniero en logística. Durante más de 15 años lideré
              operaciones para {CLIENTES}.
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">
              Hoy pongo esa experiencia a tu servicio: stock crítico asegurado, entrega en terreno y
              faena, y trazabilidad total. No somos un vendedor más, trabajamos de logístico a
              logístico.
            </p>
          </div>
          <dl className="self-end">
            {CIFRAS.map((c) => (
              <div key={c.valor} className="grid gap-x-6 border-t border-white/25 py-5 sm:grid-cols-[12rem_1fr] sm:items-baseline">
                <dt className="text-3xl font-extrabold [font-stretch:112%]">{c.valor}</dt>
                <dd className="text-lg text-white/85">{c.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="como-cotizar" className="contenedor py-16 sm:py-24">
        <h2 className="text-3xl sm:text-5xl">Cotiza en tres pasos</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3">
          {PASOS.map((p, i) => (
            <li key={p.titulo} className="flex gap-4">
              <span aria-hidden="true" className="text-5xl font-black leading-none text-cielo [font-stretch:115%]">{i + 1}</span>
              <div>
                <h3 className="text-xl">{p.titulo}</h3>
                <p className="mt-2 leading-relaxed text-acero">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="contacto" className="bg-niebla">
        <div className="contenedor grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl sm:text-5xl">¿Necesitas algo que no está en el catálogo?</h2>
            <p className="mt-4 max-w-lg text-lg text-acero">
              Cuéntanos qué prendas, cuántas y dónde se entregan.
            </p>
            <a href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer" className={boton('naranja', 'mt-7')}>
              <MessageCircle size={20} aria-hidden="true" />
              Escribir por WhatsApp
            </a>
          </div>
          <dl className="grid gap-5 text-lg">
            <div>
              <dt className="text-base text-acero">Teléfono</dt>
              <dd><a className="font-bold hover:underline" href={`tel:${EMPRESA.telefono.replace(/\s/g, '')}`}>{EMPRESA.telefono}</a></dd>
            </div>
            <div>
              <dt className="text-base text-acero">Correo</dt>
              <dd><a className="break-all font-bold hover:underline" href={`mailto:${CONTACTO_EMAIL}`}>{CONTACTO_EMAIL}</a></dd>
            </div>
            <div>
              <dt className="text-base text-acero">Horario</dt>
              <dd className="font-bold">{EMPRESA.horario}</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
