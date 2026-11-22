// Cabecera del formulario: "PASO X DE N" + porcentaje dorado, y barra de progreso de 3 px
// que parte desde el borde izquierdo de la tarjeta.
export default function FormStepHeader({ step, total }) {
  const percent = Math.round((step / total) * 100);
  return (
    <div>
      <div className="flex items-center justify-between px-5 pb-4 pt-6 sm:px-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal">
          Paso {step} de {total}
        </p>
        <p className="text-[11px] font-semibold tracking-[0.12em] text-gold-deep" aria-hidden="true">
          {percent}%
        </p>
      </div>
      <div
        role="progressbar"
        aria-label="Progreso del formulario"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={`Paso ${step} de ${total}`}
        className="h-[3px] w-full"
      >
        <div className="h-full bg-gold transition-[width] duration-500 ease-out" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}