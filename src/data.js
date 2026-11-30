const img = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

export const hero = img('1507525428034-b723cf961d3e', 2000)

export const nav = [
  ['Home', '#home'],
  ['Destinations', '#destination'],
  ['Packages', '#package'],
  ['Gallery', '#gallery'],
  ['Contact', '#contact'],
]

export const destinations = [
  { name: 'Paris', country: 'France', tours: 14, price: 1190, rating: 4.8, image: img('1502602898657-3e91760cbb34') },
  { name: 'Bali', country: 'Indonesia', tours: 22, price: 890, rating: 4.9, image: img('1537996194471-e657df975ab4') },
  { name: 'Kyoto', country: 'Japan', tours: 11, price: 1420, rating: 4.7, image: img('1493976040374-85c8e12f0c0e') },
]

export const packages = [
  { title: 'Great Holiday On The Beach', desc: 'Sun, surf and slow evenings on a private stretch of coast, with every transfer handled.', image: img('1506929562872-bb421503ef21'), days: 7, people: 12, location: 'Maldives', price: 1450, rating: 4.8, reviews: 214 },
  { title: 'Santorini Island Weekend', desc: 'Whitewashed cliffs, caldera sunsets and local wine, packed into one perfect long weekend.', image: img('1533105079780-92b9be482077'), days: 3, people: 8, location: 'Greece', price: 780, rating: 4.9, reviews: 342 },
  { title: 'Alpine Lake Road Trip', desc: 'Wind through mountain passes and glassy lakes with hand-picked stays along the route.', image: img('1469854523086-cc02fe5d8800'), days: 5, people: 10, location: 'Switzerland', price: 1090, rating: 4.7, reviews: 156 },
]

export const gallery = [
  img('1476514525535-07fb3b4ae5f1', 700),
  img('1512453979798-5ea266f8880c', 700),
  img('1519681393784-d120267933ba', 700),
  img('1501785888041-af3ef285b470', 700),
  img('1488646953014-85cb44e25828', 700),
]

export const perks = [
  ['Handpicked stays', 'Every hotel and guide is vetted by our team.'],
  ['Flexible booking', 'Free changes up to 14 days before you fly.'],
  ['24/7 support', 'A real human is always one message away.'],
]
