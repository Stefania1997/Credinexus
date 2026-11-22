// Título en DM Serif Display; la parte final va en cursiva dorada.
// `as` permite elegir h1/h2/h3 para mantener la jerarquía.
// tone="dark" = texto blanco.
export default function SectionTitle({
  children,
  accent,
  as: Tag = 'h2',
  tone = 'light',
  size = 'text-h2',
  className = '',
  id,
}) {
  const color = tone === 'dark' ? 'text-white' : 'text-navy';
  return (
    <Tag id={id} className={`font-serif text-balance ${size} ${color} ${className}`}>
      {children}
      {accent && (
        <>
          {' '}
          <em className="italic text-gold">{accent}</em>
        </>
      )}
    </Tag>
  );
}