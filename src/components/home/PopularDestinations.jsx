import { Link } from 'react-router-dom'
import { destinations } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'
import DestinationCard from '../ui/DestinationCard'

const stagger = ['', 'md:mt-16', 'md:mt-32']

export default function PopularDestinations() {
  return (
    <Section id="destinations">
      <Heading title="Three cities, one great route" text="Start where you land. Each city has its own tours, or join them into the Golden Triangle." />
      <div className="grid items-start gap-12 md:grid-cols-3">
        {destinations.map((d, i) => <DestinationCard key={d.slug} d={d} className={stagger[i]} />)}
      </div>
      <p className="mt-14"><Link to="/destinations" className="font-semibold text-brand underline decoration-brand-light decoration-2 underline-offset-4">What to see in each city</Link></p>
    </Section>
  )
}
