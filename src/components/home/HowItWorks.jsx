import { howItWorks } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'

export default function HowItWorks() {
  return (
    <Section id="how-it-works" tone="mist">
      <Heading title="How it works" text="Three steps from first message to wheels rolling." />
      <ol className="grid gap-10 md:grid-cols-3">
        {howItWorks.map((s, i) => (
          <li key={s.title} className="flex gap-5">
            <span className="font-display text-6xl leading-none text-brand-light" aria-hidden="true">{i + 1}</span>
            <div>
              <h3>{s.title}</h3>
              <p className="mt-2 text-[15px]">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
