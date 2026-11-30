import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Plane, X } from 'lucide-react'
import { nav, site } from '../../data'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { setOpen(false) }, [pathname])
  const solid = scrolled || open
  const link = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-brand-light ${solid ? 'text-ink' : 'text-white'} ${isActive ? 'underline underline-offset-8 decoration-brand-light decoration-2' : ''}`
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${solid ? 'bg-white shadow-md' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className={`flex items-center gap-2 font-display text-xl font-extrabold ${solid ? 'text-ink' : 'text-white'}`}>
          <Plane className="text-brand-light" size={22} /> {site.name}
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>)}
        </nav>
        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className={`md:hidden ${solid ? 'text-ink' : 'text-white'}`}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-slate-100 bg-white px-5 py-3 md:hidden">
          {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className="py-3 text-sm font-medium text-ink">{n.label}</NavLink>)}
        </nav>
      )}
    </header>
  )
}
