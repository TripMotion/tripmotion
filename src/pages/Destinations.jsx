import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { destinations } from '../data'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'

export default function Destinations() {
  return (
    <>
      <PageHero title="Destinations" text="The cities we cover, and what makes each one worth a day." image={destinations[0].image} />
      <Section>
        <div className="space-y-24">
          {destinations.map((d, i) => (
            <article key={d.slug} className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
              <div className={`mx-auto w-full max-w-sm overflow-hidden rounded-t-full bg-line ${i % 2 ? 'md:order-2' : ''}`}>
                <img src={d.image} alt={d.name} loading="lazy" className="aspect-[3/4] w-full object-cover" />
              </div>
              <div>
                <p className="font-semibold text-sea">{d.state}</p>
                <h2 className="mt-1">{d.name}: {d.tagline.toLowerCase()}</h2>
                <p className="mt-4">{d.summary}</p>
                <ul className="mt-6 grid max-w-md grid-cols-2 gap-x-6 gap-y-2 border-t-2 border-ink pt-5 text-[15px] text-ink">
                  {d.highlights.map((h) => <li key={h} className="flex items-center gap-2"><Check size={16} className="text-brand" />{h}</li>)}
                </ul>
                <p className="mt-5 text-[15px]">Best time to visit: <b className="text-ink">{d.bestTime}</b></p>
                <Link to={`/packages?destination=${d.slug}`} className="mt-7 inline-block rounded-full bg-brand px-7 py-3 font-semibold text-white transition hover:bg-ink">See {d.name} packages</Link>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
