import Eyebrow from '../common/Eyebrow.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import Button from '../common/Button.jsx';
import CheckListRow from '../common/CheckListRow.jsx';
import { PERSONAS } from '../../content/index.js';
import useRequestForm from '../../hooks/useRequestForm.js';
import img640 from '../../assets/imagenes/personas-640.webp';
import img1024 from '../../assets/imagenes/personas-1024.webp';
import img1600 from '../../assets/imagenes/personas-1600.webp';

export default function Personas() {
  const requestForm = useRequestForm();

  return (
    <section id="personas" aria-labelledby="personas-title" className="grid bg-warm lg:grid-cols-2">
      {/* Foto: ocupa toda su mitad */}
      <div className="relative h-80 sm:h-[420px] lg:h-auto lg:min-h-[clamp(560px,46vw,840px)]">
        <img
          src={img1024}
          srcSet={`${img640} 640w, ${img1024} 1024w, ${img1600} 1600w`}
          sizes="(min-width: 1024px) 50vw, 100vw"
          width="1600"
          height="1067"
          alt={PERSONAS.imageAlt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[58%_50%]"
        />
      </div>

      {/* Texto */}
      <div className="flex items-center px-6 py-14 sm:px-12 md:py-16 lg:px-[clamp(40px,7vw,150px)] lg:py-20">
        <div className="w-full max-w-[720px]">
          <Eyebrow>{PERSONAS.eyebrow}</Eyebrow>
          <SectionTitle
                id="personas-title"
                size="text-[clamp(1.75rem,2.4vw,2.75rem)] leading-[1.15]"
                className="mt-5"
            >
            {PERSONAS.title}
          </SectionTitle>
          <p className="mt-4 text-[15px] leading-relaxed text-muted md:text-base">
            {PERSONAS.subtitle} <span className="font-semibold text-gold-deep">{PERSONAS.subtitleAccent}</span>
          </p>

          <ul className="mt-8 border-y border-navy/20">
            {PERSONAS.items.map((item) => (
              <CheckListRow key={item}>{item}</CheckListRow>
            ))}
          </ul>

          <div className="mt-9">
            <Button
              variant="primary"
              onClick={() => requestForm({ clientType: 'persona' })}
              className="w-full sm:w-auto"
            >
              {PERSONAS.cta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}