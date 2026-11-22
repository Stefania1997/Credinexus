import { Check } from 'lucide-react';

/**
 * Caja de opción (radio o casilla). Usa un <input> nativo oculto visualmente (sr-only):
 * así hereda teclado, lectores de pantalla y estados sin código extra.
 * Seleccionada: borde azul marino + fondo dorado muy tenue + check.
 */
export default function OptionBox({ type = 'radio', value, registration, icon: Icon, size = 'lg', children }) {
  const sizing =
    size === 'lg'
      ? 'min-h-[64px] px-5 text-base sm:min-h-[82px] sm:px-[26px] sm:text-xl'
      : 'min-h-[56px] px-4 text-base';

  return (
    <label className="group relative block cursor-pointer">
      <input type={type} value={value} className="peer sr-only" {...registration} />
      <span
        className={`flex items-center gap-3 border border-line bg-white font-semibold leading-snug text-navy transition-colors duration-150 group-hover:border-navy/50 peer-checked:border-navy peer-checked:bg-gold/[0.08] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy peer-checked:[&_svg.mark]:opacity-100 ${sizing}`}
      >
        {Icon && <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-navy" strokeWidth={1.5} />}
        <span className="flex-1">{children}</span>
        <Check
          aria-hidden="true"
          className="mark h-5 w-5 shrink-0 text-navy opacity-0 transition-opacity"
          strokeWidth={2}
        />
      </span>
    </label>
  );
}