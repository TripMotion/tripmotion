import { about, img, photos } from '../data'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import Heading from '../components/ui/Heading'

export default function About() {
  return (
    <>
      <PageHero title="About us" text="Local people, honest planning, unforgettable journeys." image={img(photos.tajGarden, 1600)} />
      <Section>
        <div className="mx-auto max-w-3xl space-y-10">
          <div><h2 className="text-2xl font-bold">Our story</h2><p className="mt-3">{about.story}</p></div>
          <div><h2 className="text-2xl font-bold">Our vision</h2><p className="mt-3">{about.vision}</p></div>
        </div>
      </Section>
      <Section tone="mist">
        <Heading kicker="What we stand for" title="Our values" />
        <div className="grid gap-6 md:grid-cols-3">
          {about.values.map((v) => (
            <div key={v.title} className="rounded-2xl bg-white p-6 shadow-md">
              <h3 className="text-lg font-bold">{v.title}</h3><p className="mt-1 text-sm">{v.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
