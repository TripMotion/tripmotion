import { img, photos } from './images'

export const destinations = [
  {
    slug: 'agra',
    name: 'Agra',
    state: 'Uttar Pradesh',
    tagline: 'Home of the Taj Mahal',
    summary: 'Marble monuments, Mughal forts and sunrise views over the Yamuna.',
    highlights: ['Taj Mahal', 'Agra Fort', 'Mehtab Bagh', 'Fatehpur Sikri'],
    bestTime: 'Oct – Mar',
    image: img(photos.taj, 1200),
  },
  {
    slug: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    tagline: 'The Pink City',
    summary: 'Royal palaces, hilltop forts and bustling bazaars.',
    highlights: ['Amber Fort', 'Hawa Mahal', 'City Palace', 'Jantar Mantar'],
    bestTime: 'Oct – Mar',
    image: img(photos.hawaMahal, 1200),
  },
  {
    slug: 'delhi',
    name: 'Delhi',
    state: 'NCT of Delhi',
    tagline: 'Where old meets new',
    summary: 'Centuries of history, street food and grand colonial boulevards.',
    highlights: ['India Gate', 'Red Fort', "Humayun's Tomb", 'Chandni Chowk'],
    bestTime: 'Oct – Mar',
    image: img(photos.indiaGate, 1200),
  },
]

export const getDestination = (slug) => destinations.find((d) => d.slug === slug)
