import { Link } from 'react-router-dom'
import { destinations } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'
import DestinationCard from '../ui/DestinationCard'

export default function PopularDestinations() {
  return (
    <Section id="destinations">
      <Heading kicker="Uncover places" title="Popular destinations" />
      <div className="grid gap-8 md:grid-cols-3">
        {destinations.map((d) => <DestinationCard key={d.slug} d={d} />)}
      </div>
      <p className="mt-10 text-center"><Link to="/destinations" className="font-semibold text-brand hover:text-brand-dark">See all destinations →</Link></p>
    </Section>
  )
}
