import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { enquiryLink } from '../../lib/contact'

// Opens WhatsApp/email when configured, otherwise falls back to the contact page.
export default function EnquiryButton({ text, children = 'Book on WhatsApp', className = '' }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 font-semibold transition ${className || 'bg-brand text-white hover:bg-brand-dark'}`
  const href = enquiryLink(text)
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}><MessageCircle size={18} />{children}</a>
  ) : (
    <Link to="/contact" className={cls}><MessageCircle size={18} />{children}</Link>
  )
}
