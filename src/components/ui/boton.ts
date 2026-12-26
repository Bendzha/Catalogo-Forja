const VARIANTES = {
  naranja: 'bg-naranja text-tinta hover:bg-[#ff9d2b]',
  tinta: 'bg-tinta text-white hover:bg-[#1d3a50]',
  linea: 'border-2 border-tinta text-tinta hover:bg-tinta hover:text-white',
} as const;

/** Clases de botón, para usar igual en <button>, <a> y <Link>. */
export const boton = (variante: keyof typeof VARIANTES = 'naranja', extra = '') =>
  `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-6 py-2.5 text-base font-bold transition-colors disabled:cursor-not-allowed disabled:bg-borde disabled:text-acero ${VARIANTES[variante]} ${extra}`;
