import Hero from '../components/home/Hero'
import PopularDestinations from '../components/home/PopularDestinations'
import FeaturedPackages from '../components/home/FeaturedPackages'
import WhyUs from '../components/home/WhyUs'
import HowItWorks from '../components/home/HowItWorks'
import Testimonials from '../components/home/Testimonials'
import ContactCta from '../components/home/ContactCta'

export default function Home() {
  return (
    <>
      <Hero />
      <PopularDestinations />
      <FeaturedPackages />
      <WhyUs />
      <HowItWorks />
      <Testimonials />
      <ContactCta />
    </>
  )
}
