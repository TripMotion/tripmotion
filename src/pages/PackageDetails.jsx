import { Link, useParams } from 'react-router-dom'
import { Check, Clock, MapPin, Users, X } from 'lucide-react'
import { getDestination, getPackage } from '../data'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import Price from '../components/ui/Price'
import EnquiryButton from '../components/ui/EnquiryButton'
import NotFound from './NotFound'

const List = ({ title, items, Icon, color }) => (
  <div>
    <h3 className="text-lg font-bold">{title}</h3>
    <ul className="mt-3 space-y-2 text-sm">
      {items.map((i) => <li key={i} className="flex items-start gap-2"><Icon size={16} className={`mt-0.5 shrink-0 ${color}`} />{i}</li>)}
    </ul>
  </div>
)

export default function PackageDetails() {
  const p = getPackage(useParams().slug)
  if (!p) return <NotFound />
  const dest = getDestination(p.destination)
  return (
    <>
      <PageHero title={p.title} text={p.summary} image={p.image} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <div>
            <h2 className="text-2xl font-bold">Itinerary</h2>
            <ol className="mt-6 space-y-6 border-l-2 border-brand/30 pl-6">
              {p.itinerary.map((s) => (
                <li key={s.title} className="relative">
                  <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-brand" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-sea">{s.day}</p>
                  <h3 className="font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              <List title="Inclusions" items={p.inclusions} Icon={Check} color="text-green-600" />
              <List title="Exclusions" items={p.exclusions} Icon={X} color="text-red-500" />
            </div>
          </div>
          <aside className="h-fit rounded-2xl border border-slate-200 p-6 shadow-md lg:sticky lg:top-24">
            <Price value={p.price} />
            <ul className="mt-4 space-y-3 text-sm text-ink">
              <li className="flex items-center gap-2"><Clock size={16} className="text-brand" />{p.duration}</li>
              <li className="flex items-center gap-2"><Users size={16} className="text-brand" />{p.groupSize}</li>
              <li className="flex items-center gap-2"><MapPin size={16} className="text-brand" />{dest?.name}, {dest?.state}</li>
            </ul>
            <div className="mt-6 flex flex-col gap-3">
              <EnquiryButton text={`Hi TripMotion, I'm interested in "${p.title}".`} />
              <Link to="/contact" className="rounded-full border border-brand px-7 py-3 text-center font-semibold text-brand transition hover:bg-brand hover:text-white">Send an enquiry</Link>
            </div>
          </aside>
        </div>
      </Section>
    </>
  )
}
