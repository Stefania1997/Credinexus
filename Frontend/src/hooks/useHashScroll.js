import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { scrollToId } from '../utils/scroll.js';

// Posición de scroll de cada entrada del historial. Vive en memoria, no en el navegador.
const positions = new Map();

// - Navegar a "/#seccion": baja a esa sección.
// - Cambiar de página: empieza arriba.
// - Volver atrás/adelante: regresa exactamente a donde estaba.
export default function useHashScroll() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  // Recuerda hasta dónde bajó la persona en la página actual
  useEffect(() => {
    const save = () => positions.set(key, window.scrollY);
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, [key]);

  useEffect(() => {
    // Atrás / adelante: restaurar la posición guardada
    if (navigationType === 'POP' && positions.has(key)) {
      const y = positions.get(key);
      const t = setTimeout(() => window.scrollTo({ top: y, behavior: 'instant' }), 60);
      return () => clearTimeout(t);
    }

    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // Pequeña espera para que la página destino ya esté montada
      const t = setTimeout(() => {
        if (!scrollToId(id)) window.scrollTo({ top: 0, behavior: 'instant' });
      }, 60);
      return () => clearTimeout(t);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash, key, navigationType]);
}