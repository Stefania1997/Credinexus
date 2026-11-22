export default function ProcessStep({ number, title, text, isLast = false }) {
  return (
    <li>
      <div className="flex items-center gap-5">
        <span className="font-serif text-5xl italic leading-none text-gold" aria-hidden="true">
          {number}
        </span>
        {!isLast && <span aria-hidden="true" className="h-px flex-1 bg-navy/20" />}
      </div>

      <h3 className="mt-7 font-serif text-xl leading-snug text-navy lg:text-2xl">{title}</h3>
      <p className="mt-3 max-w-[30ch] text-[15px] leading-relaxed text-muted">{text}</p>
    </li>
  );
}