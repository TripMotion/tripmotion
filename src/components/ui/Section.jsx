export default function Section({ id, tone = 'white', children }) {
  return (
    <section id={id} className={`py-20 md:py-24 ${tone === 'mist' ? 'bg-mist' : ''}`}>
      <div className="mx-auto max-w-6xl px-5">{children}</div>
    </section>
  )
}
