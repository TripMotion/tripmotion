import { Link } from 'react-router-dom'
import EnquiryButton from '../ui/EnquiryButton'

export default function ContactCta() {
  return (
    <section className="bg-brand py-20 text-white md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="max-w-2xl text-white">Tell us when you land. We'll plan the rest.</h2>
        <p className="mt-4 max-w-xl text-white/85">Message us on WhatsApp and a local travel expert replies within one business day.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <EnquiryButton text="Hi TripMotion, I'd like to book a trip." className="bg-brand-light text-ink hover:bg-white" />
          <Link to="/contact" className="rounded-full border-2 border-white/80 px-7 py-3 font-semibold transition hover:bg-white hover:text-ink">Send an enquiry</Link>
        </div>
      </div>
    </section>
  )
}
