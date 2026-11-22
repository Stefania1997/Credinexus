import { Check } from 'lucide-react';

// Fila de lista separada por línea fina: número o check dorado + texto.
export default function CheckListRow({ children, number, checkSide = 'left', tone = 'light' }) {
  const text = tone === 'dark' ? 'text-white' : 'text-navy';
  const border = tone === 'dark' ? 'border-white/20' : 'border-navy/20';
  return (
    <li className={`flex min-h-[56px] items-center gap-4 border-b py-3.5 last:border-b-0 sm:gap-5 ${border}`}>
      {number && (
        <span className="w-7 shrink-0 font-serif text-sm italic text-gold-deep" aria-hidden="true">
          {number}
        </span>
      )}
      {checkSide === 'left' && (
        <Check aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-gold-deep" strokeWidth={2} />
      )}
      <span className={`flex-1 text-[15px] leading-snug sm:text-base ${text}`}>{children}</span>
      {checkSide === 'right' && (
        <Check aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-muted" strokeWidth={1.75} />
      )}
    </li>
  );
}