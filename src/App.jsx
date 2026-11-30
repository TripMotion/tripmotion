import { useEffect, useState } from 'react'
import { Calendar, Clock, MapPin, Menu, Phone, Search, Star, Users, X, Plane, Mail } from 'lucide-react'
import { destinations, gallery, hero, nav, packages, perks } from './data'

const Heading = ({ kicker, title }) => (
  <div className="text-center max-w-2xl mx-auto mb-12">
    <p className="text-sea font-semibold uppercase tracking-widest text-sm">{kicker}</p>
    <h2 className="mt-2 text-3xl md:text-4xl font-bold">{title}</h2>
    <div className="mt-4 mx-auto h-1 w-16 rounded bg-brand" />
  </div>
)

const Rating = ({ value }) => (
  <span className="inline-flex items-center gap-1 text-sm font-medium text-ink">
    <Star size={14} className="fill-amber-400 text-amber-400" /> {value}
  </span>
)

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const solid = scrolled || open
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${solid ? 'bg-white shadow-md' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className={`flex items-center gap-2 font-display text-xl font-extrabold ${solid ? 'text-ink' : 'text-white'}`}>
          <Plane className="text-brand-light" size={22} /> TripMotion
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className={`text-sm font-medium transition-colors hover:text-brand-light ${solid ? 'text-ink' : 'text-white'}`}>{label}</a>
          ))}
          <a href="#package" className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark">Book now</a>
        </nav>
        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className={`md:hidden ${solid ? 'text-ink' : 'text-white'}`}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="md:hidden flex flex-col border-t border-slate-100 bg-white px-5 py-3">
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-3 text-sm font-medium text-ink">{label}</a>
          ))}
        </nav>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="relative flex min-h-[92vh] items-center justify-center text-center text-white">
      <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink/80" />
      <div className="relative px-5 pt-16 max-w-3xl">
        <p className="font-semibold uppercase tracking-[0.25em] text-sm text-brand-light">Let's go on an adventure</p>
        <h1 className="mt-4 text-4xl sm:text-6xl font-extrabold leading-tight text-white">Journey to explore the world</h1>
        <p className="mt-5 text-lg text-white/85">Curated destinations, handcrafted packages and zero-stress planning. Your next story starts here.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="#package" className="rounded-full bg-brand px-8 py-3 font-semibold transition hover:bg-brand-dark">Explore packages</a>
          <a href="#destination" className="rounded-full border border-white/70 px-8 py-3 font-semibold transition hover:bg-white hover:text-ink">Destinations</a>
        </div>
      </div>
    </section>
  )
}

function SearchBar() {
  const [q, setQ] = useState({ where: '', date: '', people: '2' })
  const [done, setDone] = useState(false)
  const set = (k) => (e) => { setDone(false); setQ({ ...q, [k]: e.target.value }) }
  const field = 'w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20'
  return (
    <section className="relative z-10 -mt-14 px-5">
      <form onSubmit={(e) => { e.preventDefault(); setDone(true) }} className="mx-auto grid max-w-5xl gap-4 rounded-2xl bg-white p-6 shadow-xl md:grid-cols-[1fr_1fr_1fr_auto] md:items-end">
        <label className="text-sm font-medium text-ink">Where to?
          <input required value={q.where} onChange={set('where')} placeholder="Santorini, Bali…" className={`${field} mt-1`} />
        </label>
        <label className="text-sm font-medium text-ink">When
          <input required type="date" value={q.date} onChange={set('date')} className={`${field} mt-1`} />
        </label>
        <label className="text-sm font-medium text-ink">Travellers
          <input type="number" min="1" max="20" value={q.people} onChange={set('people')} className={`${field} mt-1`} />
        </label>
        <button className="flex items-center justify-center gap-2 rounded-lg bg-brand px-8 py-3 font-semibold text-white transition hover:bg-brand-dark"><Search size={18} /> Search</button>
        {done && <p role="status" className="md:col-span-4 text-sm text-brand-dark">Great choice! We'll send {q.where} options for {q.people} traveller(s) shortly.</p>}
      </form>
    </section>
  )
}

function Destinations() {
  return (
    <section id="destination" className="mx-auto max-w-6xl px-5 py-24">
      <Heading kicker="Uncover places" title="Popular destinations" />
      <div className="grid gap-8 md:grid-cols-3">
        {destinations.map((d) => (
          <article key={d.name} className="group overflow-hidden rounded-2xl bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img src={d.image} alt={`${d.name}, ${d.country}`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="flex items-center gap-1 text-sm text-white/80"><MapPin size={14} /> {d.country}</p>
                <h3 className="text-2xl font-bold text-white">{d.name}</h3>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span>{d.tours} tours</span>
                  <span>from <b className="text-lg">${d.price}</b></span>
                </div>
              </div>
              <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1"><Rating value={d.rating} /></span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Packages() {
  return (
    <section id="package" className="bg-mist py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Heading kicker="Popular packages" title="Check out our packages" />
        <div className="grid gap-8 md:grid-cols-3">
          {packages.map((p) => (
            <article key={p.title} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl">
              <img src={p.image} alt={p.title} loading="lazy" className="aspect-[3/2] w-full object-cover" />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed">{p.desc}</p>
                <ul className="mt-5 grid grid-cols-3 gap-2 border-y border-slate-100 py-4 text-xs text-ink">
                  <li className="flex flex-col items-center gap-1"><Clock size={16} className="text-brand" />{p.days} days</li>
                  <li className="flex flex-col items-center gap-1"><Users size={16} className="text-brand" />Max {p.people}</li>
                  <li className="flex flex-col items-center gap-1"><MapPin size={16} className="text-brand" />{p.location}</li>
                </ul>
                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <Rating value={p.rating} /> <span className="text-xs">({p.reviews})</span>
                    <p className="text-2xl font-extrabold text-ink">${p.price}<span className="text-xs font-normal text-slate-500"> /person</span></p>
                  </div>
                  <a href="#contact" className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark">Book now</a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {perks.map(([t, d]) => (
            <div key={t} className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-bold text-lg">{t}</h3>
              <p className="mt-1 text-sm">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-6xl px-5 py-24">
      <Heading kicker="Photo gallery" title="Photos from travellers" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
        {gallery.map((src, i) => (
          <figure key={src} className={`overflow-hidden rounded-xl ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
            <img src={src} alt={`Traveller photo ${i + 1}`} loading="lazy" className="h-full min-h-40 w-full object-cover transition duration-500 hover:scale-105" />
          </figure>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const field = 'w-full rounded-lg border border-white/30 bg-white/10 px-4 py-3 text-white placeholder-white/60 outline-none focus:border-white'
  return (
    <section id="contact" className="bg-gradient-to-br from-brand-dark to-sea py-24 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div>
          <p className="font-semibold uppercase tracking-widest text-sm text-white/70">Call to action</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-white">Ready for an unforgettable trip? Remember us!</h2>
          <p className="mt-4 text-white/85">Tell us where you dream of going and a travel expert will reply within one business day.</p>
        </div>
        {sent ? (
          <p role="status" className="rounded-xl bg-white/15 p-8 text-lg">Thanks! We'll be in touch very soon. ✈️</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="flex flex-col gap-4">
            <input required placeholder="Your name" aria-label="Your name" className={field} />
            <input required type="email" placeholder="Email address" aria-label="Email address" className={field} />
            <textarea rows="3" placeholder="Where would you like to go?" aria-label="Message" className={field} />
            <button className="rounded-full bg-white px-8 py-3 font-semibold text-brand-dark transition hover:bg-ink hover:text-white">Send enquiry</button>
          </form>
        )}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 font-display text-xl font-extrabold text-white"><Plane size={20} className="text-brand-light" /> TripMotion</p>
          <p className="mt-3 text-sm">Making travel simple, personal and memorable since day one.</p>
        </div>
        <ul className="space-y-2 text-sm">
          {nav.map(([l, h]) => <li key={h}><a href={h} className="hover:text-white">{l}</a></li>)}
        </ul>
        <ul className="space-y-2 text-sm">
          <li className="flex items-center gap-2"><Phone size={14} /> +1 (555) 010-2030</li>
          <li className="flex items-center gap-2"><Mail size={14} /> hello@tripmotion.example</li>
          <li className="flex items-center gap-2"><Calendar size={14} /> Mon–Sat, 9am–6pm</li>
        </ul>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} TripMotion. All rights reserved.</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SearchBar />
        <Destinations />
        <Packages />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
