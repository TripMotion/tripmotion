import { Link } from 'react-router-dom'
import { img, photos, site } from '../../data'
import EnquiryButton from '../ui/EnquiryButton'
import RouteMap from './RouteMap'

export default function Hero() {
  return (
    <section className="relative flex min-h-[94vh] items-end overflow-hidden bg-ink text-white">
      <img src={img(photos.taj, 2000)} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/10" />
      <div className="relative mx-auto grid w-full max-w-6xl items-end gap-12 px-5 pb-16 pt-32 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <h1 className="max-w-3xl text-white">{site.tagline}</h1>
          <p className="mt-6 max-w-xl text-lg text-white/90">{site.description}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link to="/packages" className="rounded-full bg-brand-light px-8 py-3.5 font-semibold text-ink transition hover:bg-white">See our tours</Link>
            <EnquiryButton text="Hi TripMotion, I'd like to plan a trip." className="border-2 border-white/80 text-white hover:bg-white hover:text-ink">Plan on WhatsApp</EnquiryButton>
          </div>
        </div>
        <div className="hidden lg:block"><RouteMap /></div>
      </div>
    </section>
  )
}
