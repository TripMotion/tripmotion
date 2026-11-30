import { Link } from 'react-router-dom'
import { featuredPackages } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'
import PackageRow from '../ui/PackageRow'

export default function FeaturedPackages() {
  return (
    <Section id="packages" tone="mist">
      <Heading title="Tours you can book today" text="Private car, local guide, no shared coaches." />
      <div className="border-b-2 border-ink">
        {featuredPackages.map((p) => <PackageRow key={p.slug} p={p} />)}
      </div>
      <p className="mt-10"><Link to="/packages" className="font-semibold text-brand underline decoration-brand-light decoration-2 underline-offset-4">Browse all packages</Link></p>
    </Section>
  )
}
