import { useState } from 'react'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { packages, site } from '../data'
import { enquiryLink } from '../lib/contact'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import EnquiryButton from '../components/ui/EnquiryButton'

const field = 'w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20'

export default function Contact() {
  const c = site.contact
  const [f, setF] = useState({ name: '', email: '', package: '', message: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const text = `Hi TripMotion, I'm ${f.name} (${f.email}).${f.package ? ` Package: ${f.package}.` : ''} ${f.message}`.trim()
  const href = enquiryLink(text)

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    if (href) window.open(href, '_blank', 'noopener')
  }

  return (
    <>
      <PageHero title="Contact us" text="Tell us about your trip — we usually reply within one business day." />
      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
          <div className="space-y-5">
            <EnquiryButton text="Hi TripMotion, I'd like to plan a trip." />
            <ul className="space-y-4 text-sm text-ink">
              {c.phone && <li className="flex items-center gap-3"><Phone size={18} className="text-brand" />{c.phone}</li>}
              {c.email && <li className="flex items-center gap-3"><Mail size={18} className="text-brand" />{c.email}</li>}
              <li className="flex items-center gap-3"><MapPin size={18} className="text-brand" />{c.location}</li>
              <li className="flex items-center gap-3"><Clock size={18} className="text-brand" />{c.hours}</li>
            </ul>
          </div>
          {sent ? (
            <p role="status" className="h-fit rounded-xl bg-brand/10 p-8 text-ink">
              {href ? 'Thanks! Finish sending your message in the window that just opened.' : 'Thanks! Contact details are being set up — please check back soon.'}
            </p>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-4">
              <input required placeholder="Your name" aria-label="Your name" value={f.name} onChange={set('name')} className={field} />
              <input required type="email" placeholder="Email address" aria-label="Email address" value={f.email} onChange={set('email')} className={field} />
              <select aria-label="Package" value={f.package} onChange={set('package')} className={field}>
                <option value="">Interested in… (optional)</option>
                {packages.map((p) => <option key={p.slug}>{p.title}</option>)}
              </select>
              <textarea rows="4" placeholder="Dates, group size, interests…" aria-label="Message" value={f.message} onChange={set('message')} className={field} />
              <button className="rounded-full bg-brand px-8 py-3 font-semibold text-white transition hover:bg-brand-dark">Send enquiry</button>
            </form>
          )}
        </div>
      </Section>
    </>
  )
}
