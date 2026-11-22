import logoDark from '../../assets/logo/logo.webp';
import logoLight from '../../assets/logo/logo-light.webp';

// Logo oficial. variant="light" = versión blanca para fondos oscuros.
// Solo se fija la altura; el ancho es automático para que nunca se deforme.
export default function Logo({ variant = 'dark', className = 'h-9 lg:h-10' }) {
  return (
    <img
      src={variant === 'light' ? logoLight : logoDark}
      alt="CrediNexus, soluciones financieras a tu medida"
      width="1200"
      height="227"
      className={`w-auto ${className}`}
      decoding="async"
    />
  );
}