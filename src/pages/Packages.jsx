import { useSearchParams } from 'react-router-dom'
import { destinations, packages, img, defaultEnquiry } from '../data'
import EnquiryButton from '../components/ui/EnquiryButton'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import PackageRow from '../components/ui/PackageRow'
import Reveal from '../components/ui/Reveal'

export default function Packages() {
  const [params, setParams] = useSearchParams()
  const active = params.get('destination') ?? 'all'
  const list = active === 'all' ? packages : packages.filter((p) => p.covers.includes(active))
  const tab = (slug, label) => (
    <button
      key={slug}
      onClick={() => setParams(slug === 'all' ? {} : { destination: slug })}
      aria-pressed={active === slug}
      className={`rounded-full border-2 px-5 py-1.5 text-[15px] font-semibold transition-all duration-300 ${
        active === slug ? 'border-ink bg-ink text-white shadow-md' : 'border-line bg-white text-ink hover:-translate-y-0.5 hover:border-brand'
      }`}
    >
      {label}
    </button>
  )

  return (
    <>
      <PageHero title="Itineraries" text="One day, a weekend, or the full three-day trail. Private, guided and built around you." image={img('taj', 1280)} />
      <Section tone="mist">
        <Reveal>
          <div className="mb-10 flex flex-wrap gap-3">
            {tab('all', 'All routes')}
            {destinations.map((d) => tab(d.slug, d.name))}
          </div>
        </Reveal>
        {list.length ? (
          <div key={active} className="fade-up border-b-2 border-ink">
            {list.map((p, i) => <PackageRow key={p.slug} p={p} index={i} />)}
          </div>
        ) : (
          <p>No packages here yet. Message us and we&apos;ll build a custom itinerary.</p>
        )}
        <Reveal className="mt-10">
          <EnquiryButton text={defaultEnquiry} className="bg-brand text-white hover:bg-brand-dark">
            Ask for a custom quote
          </EnquiryButton>
        </Reveal>
      </Section>
    </>
  )
}
