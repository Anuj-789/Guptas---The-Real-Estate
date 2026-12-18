export default function SectionHeading({ eyebrow, title, text, light = false, center = false }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl`}>
      {eyebrow && <p className={`eyebrow mb-3 ${light ? 'text-gold' : ''}`}>{eyebrow}</p>}
      <h2 className={`text-4xl leading-tight sm:text-5xl ${light ? 'text-ivory' : 'text-forest-950'}`}>{title}</h2>
      {text && <p className={`mt-5 text-base leading-8 ${light ? 'text-ivory/65' : 'text-forest-900/65'}`}>{text}</p>}
    </div>
  )
}
