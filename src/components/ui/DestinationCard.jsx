import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'

export default function DestinationCard({ d }) {
  return (
    <Link
      to={`/packages?destination=${d.slug}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-2xl shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
    >
      <img src={d.image} alt={`${d.name}, ${d.state}`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <p className="flex items-center gap-1 text-sm text-white/80"><MapPin size={14} /> {d.state}</p>
        <h3 className="text-2xl font-bold text-white">{d.name}</h3>
        <p className="mt-1 text-sm text-white/85">{d.tagline}</p>
      </div>
    </Link>
  )
}
