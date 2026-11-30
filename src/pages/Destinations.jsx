import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { destinations } from '../data'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'

export default function Destinations() {
  return (
    <>
      <PageHero title="Destinations" text="Explore the cities we cover — each with handcrafted tours." image={destinations[0].image} />
      <Section>
        <div className="space-y-16">
          {destinations.map((d, i) => (
            <article key={d.slug} className="grid items-center gap-8 md:grid-cols-2">
              <img src={d.image} alt={d.name} loading="lazy" className={`aspect-[4/3] w-full rounded-2xl object-cover shadow-lg ${i % 2 ? 'md:order-2' : ''}`} />
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-sea">{d.state}</p>
                <h2 className="mt-1 text-3xl font-bold">{d.name} — {d.tagline}</h2>
                <p className="mt-3">{d.summary}</p>
                <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-ink">
                  {d.highlights.map((h) => <li key={h} className="flex items-center gap-2"><Check size={16} className="text-brand" />{h}</li>)}
                </ul>
                <p className="mt-4 text-sm">Best time to visit: <b className="text-ink">{d.bestTime}</b></p>
                <Link to={`/packages?destination=${d.slug}`} className="mt-6 inline-block rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">View {d.name} packages</Link>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
