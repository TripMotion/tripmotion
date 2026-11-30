import { site } from '../data'

const { whatsapp, email } = site.contact

export const whatsappLink = (text = '') =>
  whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}` : null

export const mailLink = (subject = '', body = '') =>
  email ? `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` : null

// Best available way to reach the business; null if nothing configured.
export const enquiryLink = (text) => whatsappLink(text) ?? mailLink('Trip enquiry', text)
