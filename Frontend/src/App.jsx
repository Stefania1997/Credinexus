import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import Home from './pages/Home.jsx';

// La portada se carga de inmediato. Las demás páginas se descargan solo cuando la persona entra a ellas.
const Solicitud = lazy(() => import('./pages/Solicitud.jsx'));
const Privacy = lazy(() => import('./pages/Privacy.jsx'));
const Terms = lazy(() => import('./pages/Terms.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

// Mientras se descarga la página se muestra un espacio vacío (el header y el footer siguen visibles)
function PageFallback() {
  return (
    <div className="min-h-[60vh]" role="status" aria-live="polite">
      <span className="sr-only">Cargando…</span>
    </div>
  );
}

const lazyPage = (Page) => (
  <Suspense fallback={<PageFallback />}>
    <Page />
  </Suspense>
);

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/solicitud" element={lazyPage(Solicitud)} />
        <Route path="/privacidad" element={lazyPage(Privacy)} />
        <Route path="/terminos" element={lazyPage(Terms)} />
        <Route path="*" element={lazyPage(NotFound)} />
      </Route>
    </Routes>
  );
}