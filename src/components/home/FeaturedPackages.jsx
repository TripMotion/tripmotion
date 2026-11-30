import { Link } from 'react-router-dom'
import { featuredPackages } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'
import PackageCard from '../ui/PackageCard'

export default function FeaturedPackages() {
  return (
    <Section id="packages" tone="mist">
      <Heading kicker="Featured packages" title="Tours our travellers love" />
      <div className="grid gap-8 md:grid-cols-3">
        {featuredPackages.map((p) => <PackageCard key={p.slug} p={p} />)}
      </div>
      <p className="mt-10 text-center"><Link to="/packages" className="font-semibold text-brand hover:text-brand-dark">Browse all packages →</Link></p>
    </Section>
  )
}
