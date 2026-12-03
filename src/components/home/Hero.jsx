import { Link } from 'react-router-dom'
import { ArrowDown, Play } from 'lucide-react'
import { img, site, defaultEnquiry } from '../../data'
import EnquiryButton from '../ui/EnquiryButton'
import RouteMap from './RouteMap'

const petals = [
  { left: '8%', dur: '15s', delay: '0s', size: 7 },
  { left: '22%', dur: '19s', delay: '3s', size: 5 },
  { left: '38%', dur: '14s', delay: '7s', size: 9 },
  { left: '55%', dur: '21s', delay: '1s', size: 6 },
  { left: '71%', dur: '17s', delay: '5s', size: 8 },
  { left: '86%', dur: '20s', delay: '9s', size: 5 },
  { left: '46%', dur: '23s', delay: '12s', size: 6 },
  { left: '94%', dur: '16s', delay: '2s', size: 7 },
]

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-white">
      <img
        src={img('taj', 2000)}
        alt=""
        className="hero-zoom absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/65 to-ink/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/40" />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {petals.map((petal, i) => (
          <span
            key={i}
            className="petal absolute bottom-0 rounded-full bg-brand-light/80 blur-[0.4px]"
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size,
              '--dur': petal.dur,
              '--delay': petal.delay,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-end gap-12 px-5 pb-24 pt-32 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <p className="hero-rise flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-brand-light" style={{ '--delay': '100ms' }}>
            <span className="h-px w-10 bg-brand-light" />Agra · Fatehpur Sikri · Mathura · Vrindavan
          </p>
          <h1 className="hero-rise mt-6 max-w-3xl text-white" style={{ '--delay': '220ms' }}>
            The Taj, the forts, <span className="text-brand-light">& Krishna&apos;s lanes.</span>
          </h1>
          <p className="hero-rise mt-6 max-w-xl text-lg text-white/90" style={{ '--delay': '340ms' }}>{site.description}</p>
          <div className="hero-rise mt-9 flex flex-wrap gap-4" style={{ '--delay': '460ms' }}>
            <Link to="/packages" className="btn-shine inline-flex items-center gap-2 rounded-full bg-brand-light px-8 py-3.5 font-semibold text-ink transition hover:bg-white">
              <Play size={17} fill="currentColor" />Explore itineraries
            </Link>
            <EnquiryButton
              text={defaultEnquiry}
              className="btn-shine border-2 border-white/80 text-white hover:bg-white hover:text-ink"
            >
              Get a WhatsApp quote
            </EnquiryButton>
          </div>
          <div className="hero-rise mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80" style={{ '--delay': '580ms' }}>
            <span><b className="text-brand-light">1</b> day tour</span>
            <span><b className="text-brand-light">2</b> days / 1 night</span>
            <span><b className="text-brand-light">3</b> days / 2 nights</span>
          </div>
        </div>
        <div className="hero-rise hidden lg:block" style={{ '--delay': '500ms' }}>
          <RouteMap />
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 md:flex" aria-hidden="true">
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown size={18} className="scroll-cue" />
      </div>
    </section>
  )
}
