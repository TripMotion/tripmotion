import { howItWorks } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'
import Reveal from '../ui/Reveal'

export default function HowItWorks() {
  return (
    <Section id="how-it-works" tone="mist">
      <Reveal><Heading title="From saved reel to real trip" text="Three steps between that Instagram post and the road ahead." /></Reveal>
      <ol className="grid gap-10 md:grid-cols-3">
        {howItWorks.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 140} className="flex gap-5">
            <span className="font-display text-6xl leading-none text-brand-light transition-transform duration-500 hover:scale-110" aria-hidden="true">{i + 1}</span>
            <div>
              <h3>{s.title}</h3>
              <p className="mt-2 text-[15px]">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
