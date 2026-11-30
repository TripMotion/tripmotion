import { Link } from 'react-router-dom'
import { Calendar, Mail, MapPin, Phone } from 'lucide-react'
import { nav, site } from '../../data'
import Logo from '../ui/Logo'

export default function Footer() {
  const c = site.contact
  return (
    <footer className="bg-ink text-white/75">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3">
        <div>
          <Logo className="text-white" />
          <p className="mt-4 max-w-xs text-[15px]">{site.tagline}</p>
        </div>
        <ul className="space-y-2 text-[15px]">
          {nav.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-brand-light">{n.label}</Link></li>)}
        </ul>
        <ul className="space-y-2 text-[15px]">
          {c.phone && <li className="flex items-center gap-2"><Phone size={15} /> {c.phone}</li>}
          {c.email && <li className="flex items-center gap-2"><Mail size={15} /> {c.email}</li>}
          <li className="flex items-center gap-2"><MapPin size={15} /> {c.location}</li>
          <li className="flex items-center gap-2"><Calendar size={15} /> {c.hours}</li>
        </ul>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-sm">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  )
}
