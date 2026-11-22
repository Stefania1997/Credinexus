import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from '../common/Logo.jsx';
import { NAV_LINKS } from '../../content/index.js';
import useScrollLock from '../../hooks/useScrollLock.js';

const MENU_ID = 'menu-movil';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useScrollLock(open);

  const close = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // Cierra el menú al cambiar de ruta
  useEffect(() => setOpen(false), [pathname]);

  // Escape cierra; Tab queda atrapado dentro del header mientras el menú está abierto
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        close(true);
        return;
      }
      if (e.key !== 'Tab') return;
      const focusables = headerRef.current?.querySelectorAll('a[href], button:not([disabled])');
      if (!focusables?.length) return;
      const visible = [...focusables].filter((el) => el.offsetParent !== null);
      const first = visible[0];
      const last = visible[visible.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, close]);

  // Si la pantalla se agranda a escritorio, el menú móvil se cierra
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 border-b border-line bg-warm/95 backdrop-blur supports-[backdrop-filter]:bg-warm/90"
      >
        <a
          href="#contenido"
          className="sr-only-focusable absolute left-4 top-2 z-[60] bg-navy px-4 py-2 text-sm font-semibold text-white"
        >
          Saltar al contenido
        </a>

        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link to="/#inicio" aria-label="CrediNexus, ir al inicio" className="inline-flex min-h-[44px] shrink-0 items-center">
            <Logo className="h-9 sm:h-10 lg:h-11" />
          </Link>

          {/* Navegación de escritorio */}
          <nav aria-label="Principal" className="hidden lg:flex">
            <ul className="flex items-center gap-6 xl:gap-10">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    to={`/#${link.id}`}
                    className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-navy transition-colors hover:text-gold-deep xl:text-base"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Botón hamburguesa (solo móvil y tablet) */}
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-navy lg:hidden"
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" className="h-7 w-7" /> : <Menu aria-hidden="true" className="h-7 w-7" />}
          </button>
        </div>

        {/* Menú móvil */}
        {open && (
          <nav
            id={MENU_ID}
            aria-label="Menú móvil"
            className="max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-line bg-warm pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden"
          >
            <ul className="container-x pt-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id} className="border-b border-line">
                  <Link
                    to={`/#${link.id}`}
                    onClick={() => close()}
                    className="flex min-h-[56px] items-center text-lg font-medium text-navy"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      {/* Fondo oscuro: va FUERA del <header> a propósito (ver nota abajo) */}
      {open && (
        <button
          type="button"
          aria-label="Cerrar menú"
          tabIndex={-1}
          className="fixed inset-0 z-40 bg-navy/40 lg:hidden"
          onClick={() => close()}
        />
      )}
    </>
  );
}