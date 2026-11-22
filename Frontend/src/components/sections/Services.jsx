import { useRef, useState } from 'react';
import Eyebrow from '../common/Eyebrow.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import ServiceCard from '../cards/ServiceCard.jsx';
import { SERVICES_SECTION } from '../../content/index.js';
import { SERVICES } from '../../data/services.js';
import useRequestForm from '../../hooks/useRequestForm.js';

const TABS = ['persona', 'empresa'];

// Columnas según la cantidad de tarjetas (clases completas para que Tailwind las detecte)
const GRID_BY_COUNT = {
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
  5: 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
};

// Si la última tarjeta queda sola en su fila, ocupa el ancho disponible
const LAST_SPAN_BY_COUNT = {
  3: 'sm:col-span-2 lg:col-span-1',
  4: '',
  5: 'sm:col-span-2 lg:col-span-2 xl:col-span-1',
};

export default function Services() {
  const [active, setActive] = useState('persona');
  const tabRefs = useRef({});
  const requestForm = useRequestForm();

  // Navegación por teclado de las pestañas (flechas, Inicio, Fin)
  const onTabKeyDown = (e) => {
    const index = TABS.indexOf(active);
    let next = null;
    if (e.key === 'ArrowRight') next = TABS[(index + 1) % TABS.length];
    if (e.key === 'ArrowLeft') next = TABS[(index - 1 + TABS.length) % TABS.length];
    if (e.key === 'Home') next = TABS[0];
    if (e.key === 'End') next = TABS[TABS.length - 1];
    if (next) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  const services = SERVICES[active];

  return (
    <section id="servicios" aria-labelledby="servicios-title" className="bg-mist">
      <div className="container-x section-y">
        <div className="text-center">
          <Eyebrow centered>{SERVICES_SECTION.eyebrow}</Eyebrow>
          <SectionTitle id="servicios-title" accent={SERVICES_SECTION.titleAccent} className="mt-5">
            {SERVICES_SECTION.title}
          </SectionTitle>
        </div>

        {/* Selector: Para personas / Para empresas */}
        <div
          role="tablist"
          aria-label="Tipo de cliente"
          onKeyDown={onTabKeyDown}
          className="mx-auto mt-10 flex w-full max-w-[420px] sm:mt-12 sm:w-auto sm:max-w-none sm:justify-center"
        >
          {TABS.map((id) => {
            const selected = active === id;
            return (
              <button
                key={id}
                ref={(el) => (tabRefs.current[id] = el)}
                role="tab"
                type="button"
                id={`tab-${id}`}
                aria-selected={selected}
                aria-controls={`panel-${id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(id)}
                className={`min-h-[52px] flex-1 border-b px-4 text-base transition-colors sm:w-[200px] sm:flex-none ${
                  selected
                    ? 'border-b-2 border-gold font-semibold text-navy'
                    : 'border-b-line border-navy/20 text-muted hover:text-navy'
                }`}
              >
                {SERVICES_SECTION.tabs[id]}
              </button>
            );
          })}
        </div>

        {/* Tarjetas pegadas con bordes compartidos de 1 px (gap-px sobre fondo de color línea) */}
        <div
          role="tabpanel"
          id={`panel-${active}`}
          aria-labelledby={`tab-${active}`}
          tabIndex={0}
          className="mt-10 sm:mt-12"
        >
          <ul
            key={active}
            className={`grid animate-fade-up grid-cols-1 gap-px border border-line bg-line ${
              GRID_BY_COUNT[services.length] ?? GRID_BY_COUNT[5]
            }`}
          >
            {services.map((service, i) => (
              <ServiceCard
                key={service.id}
                number={String(i + 1).padStart(2, '0')}
                icon={service.icon}
                title={service.label}
                description={service.description}
                cta={SERVICES_SECTION.cardCta}
                onSelect={() => requestForm({ clientType: active, service: service.id })}
                className={i === services.length - 1 ? LAST_SPAN_BY_COUNT[services.length] ?? '' : ''}
              />
            ))}
          </ul>
        </div>

        <p className="mx-auto mt-8 max-w-[960px] text-center text-xs leading-relaxed text-muted">
          {SERVICES_SECTION.legalNote}
        </p>
      </div>
    </section>
  );
}