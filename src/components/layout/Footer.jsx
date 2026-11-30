import { Link } from 'react-router-dom'
import { Calendar, Mail, MapPin, Phone, Plane } from 'lucide-react'
import { nav, site } from '../../data'

export default function Footer() {
  const c = site.contact
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 font-display text-xl font-extrabold text-white"><Plane size={20} className="text-brand-light" /> {site.name}</p>
          <p className="mt-3 text-sm">{site.tagline}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {nav.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-white">{n.label}</Link></li>)}
        </ul>
        <ul className="space-y-2 text-sm">
          {c.phone && <li className="flex items-center gap-2"><Phone size={14} /> {c.phone}</li>}
          {c.email && <li className="flex items-center gap-2"><Mail size={14} /> {c.email}</li>}
          <li className="flex items-center gap-2"><MapPin size={14} /> {c.location}</li>
          <li className="flex items-center gap-2"><Calendar size={14} /> {c.hours}</li>
        </ul>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  )
}
