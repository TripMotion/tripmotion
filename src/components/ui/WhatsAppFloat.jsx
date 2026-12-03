import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { defaultEnquiry } from '../../data'
import { enquiryLink } from '../../lib/contact'

export default function WhatsAppFloat() {
  const href = enquiryLink(defaultEnquiry)
  const external = Boolean(href)
  const cls =
    'pulse-ring group isolate fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-light text-ink shadow-[0_12px_35px_-8px_rgba(15,21,53,0.65)] transition hover:scale-110'

  const body = (
    <>
      <MessageCircle size={26} fill="currentColor" className="h-6 w-6" />
      <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white opacity-0 shadow-lg transition group-hover:opacity-100 sm:block">
        Get a quotation
      </span>
    </>
  )

  return external ? (
    <a href={href} target="_blank" rel="noreferrer" aria-label="Get a quotation on WhatsApp" className={cls}>{body}</a>
  ) : (
    <Link to="/contact" aria-label="Get a quotation" className={`${cls} ring-2 ring-white/40`}>{body}</Link>
  )
}
