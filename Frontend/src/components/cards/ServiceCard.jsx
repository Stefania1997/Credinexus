import { ArrowRight } from 'lucide-react';

// Tarjeta de servicio: fondo blanco, sin radio ni sombra.
// Los bordes de 1 px los aporta la grilla (gap-px), no la tarjeta.
export default function ServiceCard({ number, icon: Icon, title, description, cta, onSelect, className = '' }) {
  return (
    <li
      className={`group relative flex min-h-[220px] flex-col bg-white p-6 transition-colors duration-200 hover:bg-warm focus-within:bg-warm xl:min-h-[240px] ${className}`}
    >
      {/* Línea dorada que se despliega al pasar el mouse o enfocar */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100 group-focus-within:scale-x-100"
      />

      <div className="flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center border border-line text-gold">
          <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
        </span>
        <span className="font-serif text-sm italic text-gold-deep" aria-hidden="true">
          {number}
        </span>
      </div>

      <h3 className="mt-7 font-serif text-xl leading-snug text-navy">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>

      <div className="mt-auto pt-6">
        <div className="border-t border-line" />
        <button
          type="button"
          onClick={onSelect}
          aria-label={`${cta}: ${title}`}
          className="flex min-h-[44px] w-full items-center justify-between pt-1 text-[13px] font-bold text-navy"
        >
          <span>{cta}</span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={1.75}
          />
        </button>
      </div>
    </li>
  );
}