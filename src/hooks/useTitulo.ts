import { useEffect } from 'react';
import { EMPRESA } from '../config';

const SITIO = `${EMPRESA.nombre} ${EMPRESA.bajada}`;

export function useTitulo(titulo?: string) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | ${SITIO}` : `Ropa de trabajo para faena | ${SITIO}`;
  }, [titulo]);
}
