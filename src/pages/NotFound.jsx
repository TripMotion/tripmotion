import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-16 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-sea">Wrong turn</p>
      <h1 className="mt-3">404</h1>
      <p className="mt-3">That page wandered off the map.</p>
      <Link to="/" className="btn-shine mt-6 rounded-full bg-brand px-7 py-3 font-semibold text-white hover:bg-brand-dark">Back home</Link>
    </section>
  )
}
