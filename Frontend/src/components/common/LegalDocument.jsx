import Eyebrow from './Eyebrow.jsx';
import SectionTitle from './SectionTitle.jsx';

// Muestra un documento legal (política o términos) a partir de su contenido en src/content/legal.js
export default function LegalDocument({ doc }) {
  // Solo en desarrollo: avisa cuántos textos siguen pendientes de completar o confirmar
  const pending = import.meta.env.DEV
    ? (JSON.stringify(doc).match(/\[(?:COMPLETAR|CONFIRMAR)/g) ?? []).length
    : 0;

  return (
    <div className="bg-warm">
      <div className="container-x py-12 md:py-16 lg:py-20">
        <div className="mx-auto max-w-[820px]">
          <Eyebrow>{doc.eyebrow}</Eyebrow>
          <SectionTitle as="h1" className="mt-5">
            {doc.title}
          </SectionTitle>
          <p className="mt-3 text-sm text-muted">Última actualización: {doc.updated}</p>

          {pending > 0 && (
            <p role="note" className="mt-6 border border-gold bg-gold/10 px-4 py-3 text-[13px] font-semibold text-navy">
              Borrador (solo se ve en desarrollo): quedan {pending} textos por completar o confirmar. Búscalos con
              "[COMPLETAR" y "[CONFIRMAR" en src/content/legal.js.
            </p>
          )}

          <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-charcoal">{doc.intro}</p>

          <div className="mt-10 border-t border-navy/20">
            {doc.sections.map((section, i) => {
              const id = `legal-${i}`;
              return (
                <section key={section.title} aria-labelledby={id} className="border-b border-navy/20 py-8">
                  <h2 id={id} className="flex items-baseline gap-4 font-serif text-xl text-navy sm:text-2xl">
                    <span aria-hidden="true" className="text-sm italic text-gold-deep">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {section.title}
                  </h2>

                  {section.paragraphs?.map((text, n) => (
                    <p key={n} className="mt-4 text-[15px] leading-relaxed text-charcoal">
                      {text}
                    </p>
                  ))}

                  {section.items && (
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-charcoal marker:text-gold-deep">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {section.note && <p className="mt-4 text-[15px] font-semibold leading-relaxed text-navy">{section.note}</p>}
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}