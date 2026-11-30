import { Link } from 'react-router-dom'
import EnquiryButton from '../ui/EnquiryButton'

export default function ContactCta() {
  return (
    <section className="bg-gradient-to-br from-brand-dark to-sea py-20 text-center text-white">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="text-3xl font-bold text-white md:text-4xl">Ready to plan your India trip?</h2>
        <p className="mt-4 text-white/85">Message us on WhatsApp and a local travel expert will reply within one business day.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <EnquiryButton text="Hi TripMotion, I'd like to book a trip." className="bg-white text-brand-dark hover:bg-ink hover:text-white" />
          <Link to="/contact" className="rounded-full border border-white/70 px-7 py-3 font-semibold transition hover:bg-white hover:text-ink">Send an enquiry</Link>
        </div>
      </div>
    </section>
  )
}
