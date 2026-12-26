import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

const MAXIMO = 9999;

interface CantidadProps {
  valor: number;
  onCambio: (valor: number) => void;
  /** Qué se está contando, para lectores de pantalla. */
  etiqueta: string;
  /** Si se borra el número, espera uno nuevo en vez de dejar la cantidad en cero. */
  conservarAlVaciar?: boolean;
}

const BOTON =
  'grid size-11 shrink-0 place-items-center text-tinta hover:bg-niebla disabled:text-[#7d919e] disabled:hover:bg-transparent';

export default function Cantidad({ valor, onCambio, etiqueta, conservarAlVaciar }: CantidadProps) {
  const [vacio, setVacio] = useState(false);

  const escribir = (texto: string) => {
    const n = Number(texto.replace(/\D/g, '').slice(0, 4));
    setVacio(n === 0);
    if (n > 0 || !conservarAlVaciar) onCambio(n);
  };

  return (
    <div className="inline-flex items-center rounded-md border border-[#7d919e] bg-white">
      <button type="button" className={BOTON} disabled={valor <= 0} onClick={() => onCambio(valor - 1)} aria-label={`Quitar una, ${etiqueta}`}>
        <Minus size={16} aria-hidden="true" />
      </button>
      <input
        type="text"
        inputMode="numeric"
        autoComplete="off"
        value={vacio || valor === 0 ? '' : valor}
        placeholder="0"
        onChange={(e) => escribir(e.target.value)}
        onFocus={(e) => e.target.select()}
        onBlur={() => setVacio(false)}
        aria-label={`Cantidad, ${etiqueta}`}
        className="h-11 w-12 bg-transparent text-center text-base font-bold tabular-nums placeholder:font-normal placeholder:text-acero"
      />
      <button type="button" className={BOTON} disabled={valor >= MAXIMO} onClick={() => onCambio(valor + 1)} aria-label={`Agregar una, ${etiqueta}`}>
        <Plus size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
