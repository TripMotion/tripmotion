import { defaultEnquiry, site } from '../data'

const { whatsapp, email, instagram } = site.contact
const digits = (value) => String(value).replace(/\D/g, '')

export const whatsappConfigured = Boolean(whatsapp)

export const whatsappLink = (text = defaultEnquiry) =>
  whatsapp ? `https://wa.me/${digits(whatsapp)}?text=${encodeURIComponent(text)}` : null

export const mailLink = (subject = '', body = '') =>
  email ? `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` : null

export const enquiryLink = (text = defaultEnquiry) =>
  whatsappLink(text) ?? mailLink('Trip enquiry', text)

export const quotationMessage = (details = {}) => {
  const { packageTitle, name, phone, guestEmail, date, travellers, message } = details
  const lines = [`Hi TripMotion! Please send me a quotation${packageTitle ? ` for ${packageTitle}` : ''}.`]
  if (name) lines.push(`Name: ${name}`)
  if (phone) lines.push(`Phone / WhatsApp: ${phone}`)
  if (guestEmail) lines.push(`Email: ${guestEmail}`)
  if (date) lines.push(`Travel date: ${date}`)
  if (travellers) lines.push(`Travellers: ${travellers}`)
  if (message) lines.push(`Plan: ${message}`)
  lines.push('Please share the price, inclusions and availability. Thanks!')
  return lines.join('\n')
}

export const quotationLink = (details = {}) => {
  const text = quotationMessage(details)
  return whatsappLink(text) ?? mailLink('Quotation request', text)
}

export const instagramLink = () => instagram || null
