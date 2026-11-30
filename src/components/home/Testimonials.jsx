import { Star } from 'lucide-react'
import { testimonials } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'

// Renders nothing until genuine reviews are added to data/testimonials.js
export default function Testimonials() {
  if (!testimonials.length) return null
  return (
    <Section id="testimonials">
      <Heading kicker="Happy travellers" title="What our guests say" />
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="rounded-2xl border border-slate-200 p-6">
            <div className="flex gap-1">{Array.from({ length: t.rating }, (_, i) => <Star key={i} size={16} className="fill-amber-400 text-amber-400" />)}</div>
            <blockquote className="mt-3 text-sm">“{t.text}”</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-ink">{t.name}<span className="font-normal text-slate-500"> · {t.place}</span></figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
