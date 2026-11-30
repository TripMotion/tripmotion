import { Link } from 'react-router-dom'

// Mughal-arch crop; offset set by parent for a staggered skyline.
export default function DestinationCard({ d, className = '' }) {
  return (
    <Link to={`/packages?destination=${d.slug}`} className={`group block ${className}`}>
      <div className="overflow-hidden rounded-t-full bg-line">
        <img src={d.image} alt={`${d.name}, ${d.state}`} loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105" />
      </div>
      <h3 className="mt-5 text-2xl">{d.name}</h3>
      <p className="text-sm text-slate-600">{d.tagline}</p>
      <p className="mt-2 text-sm font-semibold text-brand underline decoration-brand-light decoration-2 underline-offset-4">See {d.name} tours</p>
    </Link>
  )
}
