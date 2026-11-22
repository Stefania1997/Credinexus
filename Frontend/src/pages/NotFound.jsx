import { Link } from 'react-router-dom';
import Eyebrow from '../components/common/Eyebrow.jsx';
import Button from '../components/common/Button.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

export default function NotFound() {
  useDocumentTitle('Página no encontrada');
  return (
    <div className="bg-warm">
      <div className="container-x section-y">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="mt-5 max-w-[18ch] font-serif text-h2 text-navy">No encontramos la página que buscas.</h1>
        <p className="mt-4 max-w-[50ch] text-base text-muted">
          Puede que el enlace haya cambiado. Vuelve al inicio o revisa nuestros servicios.
        </p>
        <div className="mt-8">
          <Button to="/">Volver al inicio</Button>
        </div>
        <p className="mt-6 text-sm text-muted">
          ¿Buscas otra cosa?{' '}
          <Link to="/solicitud" className="font-semibold text-navy underline underline-offset-4">
            Escríbenos desde el formulario
          </Link>
          .
        </p>
      </div>
    </div>
  );
}