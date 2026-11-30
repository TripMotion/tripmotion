// Global site config. Fill in the empty contact fields — UI hides links that are empty.
export const site = {
  name: 'TripMotion',
  tagline: 'Explore India, one journey at a time.',
  description:
    'Handcrafted India tours from Agra, Jaipur and Delhi — private cars, vetted stays and local guides.',
  contact: {
    whatsapp: '', // digits only with country code, e.g. '919876543210'
    email: '', // e.g. 'hello@tripmotion.in'
    phone: '', // display string, e.g. '+91 98765 43210'
    hours: 'Mon–Sat, 9am–7pm IST',
    location: 'Agra, Uttar Pradesh, India',
  },
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Packages', to: '/packages' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
]
