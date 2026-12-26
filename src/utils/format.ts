const CLP = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'CLP',
  maximumFractionDigits: 0,
});

export const formatCLP = (valor: number) => CLP.format(valor);

export const plural = (n: number, uno: string, varios: string) =>
  `${n.toLocaleString('es-CL')} ${n === 1 ? uno : varios}`;

/** Minúsculas y sin tildes, para que "pantalon" encuentre "Pantalón". */
export const normalizar = (texto: string) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
