import { Car, MessageCircle, ShieldCheck, Wallet } from 'lucide-react'
import { whyUs } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'

const icons = { Car, MessageCircle, ShieldCheck, Wallet }

export default function WhyUs() {
  return (
    <Section id="why-us">
      <Heading kicker="Why TripMotion" title="Why travel with us?" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {whyUs.map(({ icon, title, text }) => {
          const Icon = icons[icon]
          return (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand"><Icon size={22} /></span>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-1 text-sm">{text}</p>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
