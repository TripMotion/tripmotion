import { img, photos } from './images'

// price: null renders "Price on request". Set a number (INR per person) when finalised.
// All itineraries are DRAFT content — review before promoting.
export const packages = [
  {
    slug: 'agra-taj-mahal-day-tour',
    title: 'Taj Mahal & Agra Day Tour',
    destination: 'agra',
    duration: '1 day',
    groupSize: 'Private, 1–6',
    price: null,
    image: img(photos.tajGarden, 1200),
    summary: 'Sunrise at the Taj Mahal, Agra Fort and a relaxed lunch, with a private guide.',
    itinerary: [
      { day: 'Morning', title: 'Taj Mahal at sunrise', text: 'Beat the crowds with an early entry and a guided walk through the complex.' },
      { day: 'Midday', title: 'Agra Fort', text: 'Explore the Mughal fortress with views back across the river to the Taj.' },
      { day: 'Afternoon', title: 'Local lunch & markets', text: 'Try Agra specialities, then browse marble inlay workshops.' },
    ],
    inclusions: ['Private air-conditioned car', 'English-speaking guide', 'Bottled water'],
    exclusions: ['Monument entry tickets', 'Meals', 'Personal expenses'],
  },
  {
    slug: 'golden-triangle-5-days',
    title: 'Golden Triangle: Delhi – Agra – Jaipur',
    destination: 'jaipur',
    duration: '5 days / 4 nights',
    groupSize: 'Private, 2–8',
    price: null,
    image: img(photos.amber, 1200),
    summary: "India's classic circuit covering three royal cities by private car.",
    itinerary: [
      { day: 'Day 1', title: 'Arrive Delhi', text: 'Airport pick-up, Old and New Delhi sightseeing.' },
      { day: 'Day 2', title: 'Delhi → Agra', text: 'Drive to Agra, visit Agra Fort and sunset at Mehtab Bagh.' },
      { day: 'Day 3', title: 'Taj Mahal → Jaipur', text: 'Sunrise Taj visit, then drive to Jaipur via Fatehpur Sikri.' },
      { day: 'Day 4', title: 'Jaipur sightseeing', text: 'Amber Fort, City Palace, Hawa Mahal and local bazaars.' },
      { day: 'Day 5', title: 'Depart', text: 'Transfer to Delhi for your onward journey.' },
    ],
    inclusions: ['Hotel stays with breakfast', 'Private car & driver', 'Airport transfers', 'Guide in each city'],
    exclusions: ['Flights', 'Monument entry tickets', 'Lunch & dinner'],
  },
  {
    slug: 'delhi-heritage-day-tour',
    title: 'Delhi Heritage Day Tour',
    destination: 'delhi',
    duration: '1 day',
    groupSize: 'Private, 1–6',
    price: null,
    image: img(photos.indiaGate, 1200),
    summary: 'Old Delhi lanes, Mughal monuments and the grand avenues of New Delhi.',
    itinerary: [
      { day: 'Morning', title: 'Old Delhi', text: 'Red Fort, Jama Masjid and a rickshaw ride through Chandni Chowk.' },
      { day: 'Afternoon', title: 'New Delhi', text: "Humayun's Tomb, India Gate and Lodhi Garden." },
    ],
    inclusions: ['Private air-conditioned car', 'Local guide', 'Rickshaw ride'],
    exclusions: ['Monument entry tickets', 'Meals'],
  },
]

export const getPackage = (slug) => packages.find((p) => p.slug === slug)
export const featuredPackages = packages
