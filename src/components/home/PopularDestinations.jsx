import { destinations } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'
import DestinationCard from '../ui/DestinationCard'
import Reveal from '../ui/Reveal'
import { Link } from 'react-router-dom'

export default function PopularDestinations() {
  return (
    <Section id="places">
      <Reveal>
        <Heading
          title="Three stops, one unforgettable road"
          text="The Taj, an abandoned Mughal capital and the temple town of Krishna. Start anywhere — we will connect the dots."
        />
      </Reveal>
      <div className="grid items-start gap-12 md:grid-cols-3">
        {destinations.map((d, i) => (
          <Reveal key={d.slug} delay={i * 130}><DestinationCard d={d} /></Reveal>
        ))}
      </div>
      <Reveal delay={400}>
        <p className="mt-14">
          <Link to="/destinations" className="font-semibold text-brand underline decoration-brand-light decoration-2 underline-offset-4">Explore each place in detail</Link>
        </p>
      </Reveal>
    </Section>
  )
}
