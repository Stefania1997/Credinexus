// Etiqueta superior: línea dorada + texto en mayúsculas con letras espaciadas.
// tone="light" para fondos claros (dorado oscuro, buen contraste);
// tone="dark" para fondos oscuros.
export default function Eyebrow({ children, tone = 'light', centered = false, className = '' }) {
  const color = tone === 'dark' ? 'text-gold' : 'text-gold-deep';
  return (
    <p
      className={`flex items-center gap-3.5 text-[11px] font-semibold uppercase tracking-[0.24em] sm:text-xs ${color} ${
        centered ? 'justify-center' : ''
      } ${className}`}
    >
      <span aria-hidden="true" className="h-px w-10 shrink-0 bg-gold" />
      <span>{children}</span>
    </p>
  );
}