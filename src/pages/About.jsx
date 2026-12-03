import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { about, img } from '../data'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import Heading from '../components/ui/Heading'
import Reveal from '../components/ui/Reveal'

export default function About() {
  return (
    <>
      <PageHero title="About us" text="Local people, honest planning, unforgettable journeys." image={img('fatehpur', 1280)} />
      <Section>
        <div className="mx-auto max-w-3xl space-y-10">
          <Reveal><div><h2 className="text-2xl">Our story</h2><p className="mt-3">{about.story}</p></div></Reveal>
          <Reveal delay={120}><div><h2 className="text-2xl">Our vision</h2><p className="mt-3">{about.vision}</p></div></Reveal>
          <Reveal delay={200}>
            <Link to="/packages" className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 font-semibold text-white transition hover:bg-ink">
              Explore the three routes <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </Section>
      <Section tone="mist">
        <Reveal><Heading title="Our values" /></Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {about.values.map((v, i) => (
            <Reveal key={v.title} delay={i * 120}>
              <div className="card-lift h-full rounded-2xl bg-white p-6 shadow-md">
                <h3 className="text-lg">{v.title}</h3><p className="mt-2 text-sm">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}
