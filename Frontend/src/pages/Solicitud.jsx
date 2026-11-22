import { useMemo } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ClipboardCheck, PhoneCall, Send, ShieldCheck } from 'lucide-react';
import Eyebrow from '../components/common/Eyebrow.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import MultiStepForm from '../components/forms/MultiStepForm.jsx';
import { CONTACT, FORM_NEXT } from '../content/index.js';
import { parseSolicitudParams } from '../utils/formIntent.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

// Un ícono por cada punto de "Qué pasa después" (por posición)
const NEXT_ICONS = [Send, ClipboardCheck, PhoneCall];

export default function Solicitud() {
  useDocumentTitle('Solicitud de información');

  const [searchParams] = useSearchParams();
  const { clientType, service } = useMemo(
    () => parseSolicitudParams(searchParams),
    [searchParams]
  );

  // "default" = la persona abrió esta página directamente
  const navigate = useNavigate();
  const { key } = useLocation();
  const cameFromSite = key !== 'default';

  const handleExit = () => (cameFromSite ? navigate(-1) : navigate('/'));

  return (
    <div className="bg-warm">
      <div className="container-x grid items-start gap-12 py-12 md:py-16 lg:grid-cols-[5fr_8fr] lg:gap-[7%] lg:py-20">

        {/* Izquierda: presentación y qué ocurre después.
            En celular va DESPUÉS del formulario (order-2); en escritorio va a la izquierda. */}
        <div className="order-2 lg:order-1 lg:sticky lg:top-[calc(var(--header-h)+32px)]">

          <Eyebrow>{CONTACT.eyebrow}</Eyebrow>

          <SectionTitle as="h1" className="mt-5">
            {CONTACT.title}
          </SectionTitle>

          <p className="mt-4 max-w-[48ch] text-[15px] leading-relaxed text-muted md:text-base">
            {CONTACT.text}
          </p>

          {/* Qué pasa después */}
          <div className="mt-10">
            <h2 className="font-serif text-xl text-navy">
              {FORM_NEXT.title}
            </h2>

            <ol className="mt-5 space-y-5">
              {FORM_NEXT.steps.map((item, i) => {
                const Icon = NEXT_ICONS[i];

                return (
                  <li key={item.title} className="flex items-start gap-4">

                    {/* Ícono con color dorado aplicado directamente */}
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold-deep">
                      <Icon
                        aria-hidden="true"
                        className="h-[18px] w-[18px] text-gold-deep"
                        strokeWidth={1.5}
                      />
                    </span>

                    {/* Título con el mismo color */}
                    <div>
                      <h3 className="text-[15px] text-gold-deep">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {item.text}
                      </p>
                    </div>

                  </li>
                );
              })}
            </ol>
          </div>

          {/* Información protegida */}
          <div className="mt-10 flex items-start gap-4 border-t border-navy/20 pt-6">

            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold text-gold-deep">
              <ShieldCheck
                aria-hidden="true"
                className="h-5 w-5"
                strokeWidth={1.5}
              />
            </span>

            <div>
              <h2 className="font-sans text-sm font-semibold text-gold-deep">
                {CONTACT.protectedTitle}
              </h2>

              <p className="mt-1 text-sm leading-relaxed text-muted">
                {CONTACT.protectedText}
              </p>
            </div>

          </div>
        </div>

        {/* Derecha: el formulario. En celular va primero (order-1). */}
        <div className="order-1 lg:order-2">
          <MultiStepForm
            key={`${clientType ?? ''}-${service ?? ''}`}
            initialClientType={clientType}
            initialService={service}
            onExit={handleExit}
            exitLabel={cameFromSite ? 'Volver' : 'Ir al inicio'}
          />
        </div>

      </div>
    </div>
  );
}