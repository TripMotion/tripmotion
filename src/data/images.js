const unsplash = (id, w) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

const wikimedia = (hash, file, w) =>
  `https://upload.wikimedia.org/wikipedia/commons/thumb/${hash}/${file}/${w}px-${file}`

const fatehpurFile = 'Buland_Darwaza_-_Fatehpur_Sikri_-_Uttar_Pradesh_-_002.jpg'
const vrindavanFile = 'Banke_Bihari_Temple%2C_Vrindavan%2C_Mathura%2C_Uttar_Pradesh%2C_India_%282010%29.jpg'

export const photos = {
  taj: (w) => unsplash('1564507592333-c60657eea523', w),
  tajGarden: (w) => unsplash('1524492412937-b28074a5d7da', w),
  fatehpur: (w) => wikimedia('1/11', fatehpurFile, w),
  mathura: (w) => wikimedia('c/cc', 'Vishram_Ghat.jpg', w),
  vrindavan: (w) => wikimedia('0/0d', vrindavanFile, w),
}

export const img = (key, w = 900) => (photos[key] ?? photos.taj)(w)

export const ogImage = photos.taj(1200)
