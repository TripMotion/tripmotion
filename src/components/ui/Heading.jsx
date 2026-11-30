export default function Heading({ kicker, title, align = 'center' }) {
  return (
    <div className={`mb-12 max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {kicker && <p className="text-sm font-semibold uppercase tracking-widest text-sea">{kicker}</p>}
      <h2 className="mt-2 text-3xl font-bold md:text-4xl">{title}</h2>
      <div className={`mt-4 h-1 w-16 rounded bg-brand ${align === 'center' ? 'mx-auto' : ''}`} />
    </div>
  )
}
