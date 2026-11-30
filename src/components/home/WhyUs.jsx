import { Car, MessageCircle, ShieldCheck, Wallet } from 'lucide-react'
import { whyUs } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'

const icons = { Car, MessageCircle, ShieldCheck, Wallet }

export default function WhyUs() {
  return (
    <Section id="why-us">
      <Heading title="Why travel with us?" />
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {whyUs.map(({ icon, title, text }) => {
          const Icon = icons[icon]
          return (
            <div key={title} className="border-t-2 border-ink pt-5">
              <Icon size={26} className="text-brand" strokeWidth={1.75} />
              <h3 className="mt-4">{title}</h3>
              <p className="mt-2 text-[15px]">{text}</p>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
