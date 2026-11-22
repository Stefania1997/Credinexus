import Eyebrow from '../common/Eyebrow.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import { ABOUT } from '../../content/index.js';

export default function About() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="bg-warm">
      <div className="container-x py-16 md:py-20 lg:py-24">
        <Eyebrow>{ABOUT.eyebrow}</Eyebrow>

        <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-2 lg:items-start lg:gap-20">
          {/* Título en dos líneas equilibradas */}
          <SectionTitle id="nosotros-title" accent={ABOUT.titleAccent} className="max-w-[15em]">
            {ABOUT.title}
          </SectionTitle>

          {/* Párrafos con línea dorada a la izquierda en escritorio */}
          <div className="space-y-5 lg:border-l lg:border-gold/50 lg:pl-12 lg:pt-1">
            <p className="text-base font-semibold leading-relaxed text-navy md:text-lg">{ABOUT.highlight}</p>
            <p className="text-[15px] leading-relaxed text-muted md:text-base">{ABOUT.secondary}</p>
          </div>
        </div>
      </div>
    </section>
  );
}