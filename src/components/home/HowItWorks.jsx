import { howItWorks } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'

export default function HowItWorks() {
  return (
    <Section id="how-it-works" tone="mist">
      <Heading kicker="Simple process" title="How it works" />
      <ol className="grid gap-8 md:grid-cols-3">
        {howItWorks.map((s, i) => (
          <li key={s.title} className="relative rounded-2xl bg-white p-8 shadow-md">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
            <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
            <p className="mt-2 text-sm">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
