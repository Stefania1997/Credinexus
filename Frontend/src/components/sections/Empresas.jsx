import Eyebrow from '../common/Eyebrow.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import Button from '../common/Button.jsx';
import CheckListRow from '../common/CheckListRow.jsx';
import { EMPRESAS } from '../../content/index.js';
import useRequestForm from '../../hooks/useRequestForm.js';

export default function Empresas() {
  const requestForm = useRequestForm();

  return (
    <section id="empresas" aria-labelledby="empresas-title" className="dark-surface grid lg:grid-cols-2">
      {/* Mitad izquierda: azul marino, presentación (alineada arriba) */}
      <div className="bg-navy px-6 py-14 sm:px-12 md:py-16 lg:px-[clamp(40px,7vw,150px)] lg:py-24">
        <div className="w-full max-w-[720px]">
          <Eyebrow tone="dark">{EMPRESAS.eyebrow}</Eyebrow>
          <SectionTitle
            id="empresas-title"
            tone="dark"
            size="text-[clamp(1.875rem,2.7vw,3.125rem)] leading-[1.12]"
            className="mt-6"
          >
            {EMPRESAS.title}
          </SectionTitle>
        <p className="mt-6 max-w-[34em] text-base leading-relaxed text-on-dark lg:text-[17px] lg:leading-[1.7]">
            {EMPRESAS.text}
              </p>
        </div>
      </div>

      {/* Mitad derecha: azul petróleo, lista y botón (alineada arriba) */}
      <div className="bg-petrol px-6 py-14 sm:px-12 md:py-16 lg:px-[clamp(40px,7vw,150px)] lg:py-24">
        <div className="w-full max-w-[720px]">
          <h3 className="max-w-[20em] text-balance font-serif text-[clamp(1.5rem,2vw,2.25rem)] leading-snug text-white">
            {EMPRESAS.panelTitle}
          </h3>

          <ul className="mt-8 border-y border-white/20">
            {EMPRESAS.items.map((item) => (
              <CheckListRow key={item} tone="dark">
                {item}
              </CheckListRow>
            ))}
          </ul>

          <div className="mt-9">
            <Button variant="gold" onClick={() => requestForm({ clientType: 'empresa' })} className="w-full sm:w-auto">
              {EMPRESAS.cta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}