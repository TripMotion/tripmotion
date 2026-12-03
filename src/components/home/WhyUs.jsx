import { Car, MapPinned, MessageCircle, Wallet } from 'lucide-react'
import { whyUs } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'
import Reveal from '../ui/Reveal'

const icons = { Car, MapPinned, MessageCircle, Wallet }

export default function WhyUs() {
  return (
    <Section id="why-us">
      <Reveal><Heading title="Why travel with us?" text="Small team, big local knowledge, zero guesswork." /></Reveal>
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {whyUs.map(({ icon, title, text }, i) => {
          const Icon = icons[icon]
          return (
            <Reveal key={title} delay={i * 110}>
              <div className="group h-full border-t-2 border-ink pt-5 transition-colors hover:border-brand-light">
                <Icon size={28} className="text-brand transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.75} />
                <h3 className="mt-4">{title}</h3>
                <p className="mt-2 text-[15px]">{text}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
