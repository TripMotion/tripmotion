import { useSearchParams } from 'react-router-dom'
import { destinations, packages, photos, img } from '../data'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import PackageRow from '../components/ui/PackageRow'

export default function Packages() {
  const [params, setParams] = useSearchParams()
  const active = params.get('destination') ?? 'all'
  const list = active === 'all' ? packages : packages.filter((p) => p.destination === active)
  const tab = (slug, label) => (
    <button key={slug} onClick={() => setParams(slug === 'all' ? {} : { destination: slug })} aria-pressed={active === slug}
      className={`rounded-full border-2 px-5 py-1.5 text-[15px] font-semibold transition ${active === slug ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:border-ink'}`}>{label}</button>
  )
  return (
    <>
      <PageHero title="Travel packages" text="Private, guided tours across Agra, Jaipur and Delhi." image={img(photos.amber, 1600)} />
      <Section tone="mist">
        <div className="mb-10 flex flex-wrap gap-3">
          {tab('all', 'All cities')}
          {destinations.map((d) => tab(d.slug, d.name))}
        </div>
        {list.length ? (
          <div className="border-b-2 border-ink">{list.map((p) => <PackageRow key={p.slug} p={p} />)}</div>
        ) : <p>No packages here yet. Message us and we'll build a custom itinerary.</p>}
      </Section>
    </>
  )
}
