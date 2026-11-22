import Eyebrow from '../common/Eyebrow.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import CheckListRow from '../common/CheckListRow.jsx';
import { DIFFERENTIATORS } from '../../content/index.js';

export default function Differentiators() {
  return (
    <section aria-labelledby="diferenciadores-title" className="bg-stone">
      <div className="container-x grid gap-10 py-16 md:py-20 lg:grid-cols-[54fr_46fr] lg:items-start lg:gap-20 lg:py-24">
        {/* Izquierda: etiqueta, título y subtítulo (alineados arriba) */}
        <div>
          <Eyebrow>{DIFFERENTIATORS.eyebrow}</Eyebrow>
          <SectionTitle
            id="diferenciadores-title"
            accent={DIFFERENTIATORS.titleAccent}
            size="text-[clamp(1.875rem,2.7vw,3.125rem)] leading-[1.12]"
            className="mt-6"
          >
            {DIFFERENTIATORS.title}
          </SectionTitle>
          <p className="mt-6 max-w-[40ch] text-base leading-relaxed text-charcoal lg:text-[17px] lg:leading-[1.7]">
            {DIFFERENTIATORS.subtitle}
          </p>
        </div>

        {/* Derecha: lista numerada con check al final */}
        <ol className="border-y border-navy/20 lg:mt-1">
          {DIFFERENTIATORS.items.map((item, i) => (
            <CheckListRow key={item} number={String(i + 1).padStart(2, '0')} checkSide="right">
              {item}
            </CheckListRow>
          ))}
        </ol>
      </div>
    </section>
  );
}