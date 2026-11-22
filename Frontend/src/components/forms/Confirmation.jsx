import { forwardRef } from 'react';
import { CheckCircle2 } from 'lucide-react';

// Pantalla de confirmación. Solo se muestra tras una respuesta exitosa del servidor
// (o en la vista previa de diseño de desarrollo, claramente rotulada).
const Confirmation = forwardRef(function Confirmation({ code, summary, onReset, preview = false }, titleRef) {
  return (
    <div className="px-5 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-12">
      {preview && (
        <p role="note" className="mb-6 border border-gold bg-gold/10 px-4 py-3 text-[13px] font-semibold text-navy">
          Vista previa de diseño (solo desarrollo): esta pantalla NO corresponde a un envío real.
        </p>
      )}

      <CheckCircle2 aria-hidden="true" className="h-10 w-10 text-gold" strokeWidth={1.25} />
      <h3
        ref={titleRef}
        tabIndex={-1}
        className="mt-5 font-serif text-2xl text-navy outline-none sm:text-[32px] sm:leading-tight"
      >
        ¡Gracias por contactarnos!
      </h3>
      <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-charcoal">
        Hemos recibido tu solicitud. Nuestro equipo de CrediNexus se pondrá en contacto contigo para revisarla.
      </p>

      {code && (
        <div className="mt-8 border border-line bg-warm px-5 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Código de solicitud</p>
          <p className="mt-1 font-serif text-2xl text-navy">{code}</p>
        </div>
      )}

      {summary?.length > 0 && (
        <dl className="mt-6 divide-y divide-line border-y border-line">
          {summary.map((row) => (
            <div key={row.label} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
              <dt className="text-sm text-muted">{row.label}</dt>
              <dd className="text-sm font-semibold text-navy">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-8 inline-flex min-h-[44px] items-center text-sm font-semibold text-navy underline underline-offset-4"
        >
          Enviar otra solicitud
        </button>
      )}
    </div>
  );
});

export default Confirmation;