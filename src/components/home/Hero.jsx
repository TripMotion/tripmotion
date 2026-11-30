import { Link } from 'react-router-dom'
import { img, photos, site } from '../../data'
import EnquiryButton from '../ui/EnquiryButton'

export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center justify-center text-center text-white">
      <img src={img(photos.taj, 2000)} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink/80" />
      <div className="relative max-w-3xl px-5 pt-16">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-light">Agra · Jaipur · Delhi</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white sm:text-6xl">{site.tagline}</h1>
        <p className="mt-5 text-lg text-white/85">{site.description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/packages" className="rounded-full bg-brand px-8 py-3 font-semibold transition hover:bg-brand-dark">Explore packages</Link>
          <EnquiryButton text="Hi TripMotion, I'd like to plan a trip." className="border border-white/70 hover:bg-white hover:text-ink">Chat on WhatsApp</EnquiryButton>
        </div>
      </div>
    </section>
  )
}
