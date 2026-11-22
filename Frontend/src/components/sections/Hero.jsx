import Eyebrow from '../common/Eyebrow.jsx';
import Button from '../common/Button.jsx';
import { HERO } from '../../content/index.js';
import useRequestForm from '../../hooks/useRequestForm.js';
import { scrollToId } from '../../utils/scroll.js';
import hero768 from '../../assets/imagenes/hero-768.webp';
import hero1280 from '../../assets/imagenes/hero-1280.webp';
import hero1920 from '../../assets/imagenes/hero-1920.webp';
import hero2576 from '../../assets/imagenes/hero-2576.webp';

export default function Hero() {
  const requestForm = useRequestForm();

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="dark-surface relative isolate flex min-h-[560px] overflow-hidden bg-navy lg:min-h-[680px]"
    >
      {/* Foto de fondo (sin lazy: es la imagen principal de la página) */}
      <img
        src={hero1920}
        srcSet={`${hero768} 768w, ${hero1280} 1280w, ${hero1920} 1920w, ${hero2576} 2576w`}
        sizes="100vw"
        width="1920"
        height="1080"
        alt=""
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[62%_40%] md:object-[56%_40%] lg:object-[50%_40%]"
      />

      {/* Capa azul marino: densa a la izquierda (donde va el texto), más transparente a la derecha */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-navy/80 lg:bg-transparent lg:[background:linear-gradient(90deg,rgb(16_31_53/0.94)_0%,rgb(16_31_53/0.8)_38%,rgb(16_31_53/0.5)_70%,rgb(16_31_53/0.35)_100%)]"
      />

      <div className="container-x flex flex-col justify-start pb-14 pt-14 md:pb-20 md:pt-16 lg:pb-24 lg:pt-24">
        <Eyebrow tone="dark">{HERO.eyebrow}</Eyebrow>

    <h1 id="hero-title" className="mt-6 font-serif text-hero text-white md:mt-8">
        <span className="block">{HERO.titleWhite.join(' ')}</span>
        <em className="block italic text-gold">{HERO.titleGold.join(' ')}</em>
    </h1>

        <p className="mt-8 max-w-[750px] text-base leading-[1.7] text-white md:text-lg lg:mt-10 lg:text-xl">
          {HERO.description}
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap lg:mt-12">
          <Button variant="gold" onClick={() => requestForm()} className="w-full sm:w-auto">
            {HERO.primaryCta}
          </Button>
          <Button variant="outline" onClick={() => scrollToId('servicios')} className="w-full sm:w-auto">
            {HERO.secondaryCta}
          </Button>
        </div>
      </div>
    </section>
  );
}