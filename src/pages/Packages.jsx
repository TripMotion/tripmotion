import { useSearchParams } from 'react-router-dom'
import { destinations, packages, photos, img } from '../data'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import PackageCard from '../components/ui/PackageCard'

export default function Packages() {
  const [params, setParams] = useSearchParams()
  const active = params.get('destination') ?? 'all'
  const list = active === 'all' ? packages : packages.filter((p) => p.destination === active)
  const tab = (slug, label) => (
    <button key={slug} onClick={() => setParams(slug === 'all' ? {} : { destination: slug })} aria-pressed={active === slug}
      className={`rounded-full px-5 py-2 text-sm font-semibold transition ${active === slug ? 'bg-brand text-white' : 'bg-white text-ink hover:bg-brand/10'}`}>{label}</button>
  )
  return (
    <>
      <PageHero title="Travel packages" text="Private, guided tours across Agra, Jaipur and Delhi." image={img(photos.amber, 1600)} />
      <Section tone="mist">
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {tab('all', 'All')}
          {destinations.map((d) => tab(d.slug, d.name))}
        </div>
        {list.length ? (
          <div className="grid gap-8 md:grid-cols-3">{list.map((p) => <PackageCard key={p.slug} p={p} />)}</div>
        ) : <p className="text-center">No packages here yet — message us for a custom itinerary.</p>}
      </Section>
    </>
  )
}
