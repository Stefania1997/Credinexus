import { Link } from 'react-router-dom';
import Logo from '../common/Logo.jsx';
import { FOOTER, SITE } from '../../content/index.js';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="dark-surface bg-navy text-on-dark">
      <div className="container-x pb-[max(2rem,env(safe-area-inset-bottom))] pt-14 md:pt-16 lg:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr] lg:gap-10">
          <div className="md:col-span-2 lg:col-span-1">
            <Link to="/#inicio" aria-label="CrediNexus, ir al inicio" className="inline-block">
              <Logo variant="light" className="h-10 lg:h-11" />
            </Link>
            <p className="mt-6 max-w-[44ch] text-sm leading-relaxed">{FOOTER.description}</p>
          </div>

          {FOOTER.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-serif text-lg text-gold">{col.title}</h2>
              <ul className="mt-5 space-y-1">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to ?? `/#${link.id}`}
                      className="inline-flex min-h-[36px] items-center text-sm transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="font-serif text-lg text-gold">{FOOTER.contactTitle}</h2>
            <p className="mt-5 text-sm text-white">{FOOTER.contactLine}</p>
            <p className="mt-2 max-w-[34ch] text-sm leading-relaxed">{FOOTER.contactNote}</p>
          </div>
        </div>

        <div className="mt-14 border-t border-gold/30 pt-6 lg:mt-16">
          <div className="flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {SITE.name}. Todos los derechos reservados.
            </p>
            <ul className="flex items-center gap-6">
              <li>
                <Link to="/privacidad" className="inline-flex min-h-[44px] items-center hover:text-white sm:min-h-0">
                  Privacidad
                </Link>
              </li>
              <li>
                <Link to="/terminos" className="inline-flex min-h-[44px] items-center hover:text-white sm:min-h-0">
                  Términos
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}