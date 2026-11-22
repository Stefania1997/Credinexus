import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import useHashScroll from '../../hooks/useHashScroll.js';

export default function Layout() {
  useHashScroll();

  return (
    <>
      <Header />
      <main id="contenido" tabIndex={-1} className="outline-none">
        {/* Aquí se dibuja la página que corresponde a la URL */}
        <Outlet />
      </main>
      <Footer />
    </>
  );
}