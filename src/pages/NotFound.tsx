import { Link } from 'react-router-dom';
import { boton } from '../components/ui/boton';
import { useTitulo } from '../hooks/useTitulo';

interface NotFoundProps {
  titulo?: string;
  texto?: string;
}

export default function NotFound({
  titulo = 'Esta página no existe',
  texto = 'Revisa el enlace o busca la prenda en el catálogo.',
}: NotFoundProps) {
  useTitulo(titulo);
  return (
    <div className="contenedor py-24">
      <h1 className="text-4xl sm:text-5xl">{titulo}</h1>
      <p className="mt-4 text-lg text-acero">{texto}</p>
      <Link to="/catalogo" className={boton('naranja', 'mt-8')}>
        Ver catálogo
      </Link>
    </div>
  );
}
