import { Link } from 'react-router-dom'
import { Clock, MapPin, Users } from 'lucide-react'
import { getDestination } from '../../data'
import Price from './Price'

export default function PackageCard({ p }) {
  const dest = getDestination(p.destination)
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl">
      <img src={p.image} alt={p.title} loading="lazy" className="aspect-[3/2] w-full object-cover" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">{p.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed">{p.summary}</p>
        <ul className="mt-5 grid grid-cols-3 gap-2 border-y border-slate-100 py-4 text-xs text-ink">
          <li className="flex flex-col items-center gap-1"><Clock size={16} className="text-brand" />{p.duration}</li>
          <li className="flex flex-col items-center gap-1"><Users size={16} className="text-brand" />{p.groupSize}</li>
          <li className="flex flex-col items-center gap-1"><MapPin size={16} className="text-brand" />{dest?.name}</li>
        </ul>
        <div className="mt-5 flex items-center justify-between">
          <Price value={p.price} />
          <Link to={`/packages/${p.slug}`} className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark">View details</Link>
        </div>
      </div>
    </article>
  )
}
