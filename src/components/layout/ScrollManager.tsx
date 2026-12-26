import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * Al abrir una página sube al inicio, o baja hasta el ancla si el enlace trae una.
 * Con "atrás" el navegador recupera la posición, y al filtrar (REPLACE) la página no se mueve.
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const tipo = useNavigationType();

  useEffect(() => {
    if (tipo === 'REPLACE') return;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else if (tipo === 'PUSH') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key, tipo]);

  return null;
}
