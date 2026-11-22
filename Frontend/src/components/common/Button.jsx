import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const VARIANTS = {
  primary: 'bg-navy text-white hover:bg-petrol focus-visible:outline-navy',
  gold: 'bg-gold text-navy hover:brightness-95',
  outline: 'border border-white bg-transparent text-white hover:bg-white/10',
  petrol: 'bg-petrol text-white hover:bg-navy',
};

const BASE =
  'inline-flex min-h-[56px] items-center justify-center gap-3 px-7 text-[15px] font-semibold leading-none transition-colors duration-200 lg:min-h-[64px] disabled:cursor-not-allowed disabled:opacity-60';

/**
 * Botón rectangular con flecha.
 * Se dibuja como <Link> (si recibe `to`), <a> (si recibe `href`) o <button>.
 */
export default function Button({
  variant = 'primary',
  to,
  href,
  arrow = true,
  fullWidth = false,
  className = '',
  children,
  ...props
}) {
  const classes = `${BASE} ${VARIANTS[variant]} ${fullWidth ? 'w-full' : ''} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight aria-hidden="true" className="h-[18px] w-[18px] shrink-0" strokeWidth={1.75} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}