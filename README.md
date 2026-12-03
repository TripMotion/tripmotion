# TripMotion

Static React + Vite site for private tours across **Agra, Fatehpur Sikri, Mathura and Vrindavan**, deployed to GitHub Pages.

## Itineraries

- **Agra City Tour** — 1 day (`/packages/agra-city-day-tour`)
- **Agra + Fatehpur Sikri** — 2D / 1N (`/packages/agra-fatehpur-sikri-2d1n`)
- **Agra + Fatehpur Sikri + Mathura & Vrindavan** — 3D / 2N (`/packages/agra-fatehpur-sikri-mathura-vrindavan-3d2n`)

Edit content in `src/data/`. Each package supports `itinerary`, `highlights`, `inclusions`, `exclusions` and optional `price` (INR per person; `null` shows “Price on request”).

## Set the WhatsApp number

Open `src/data/site.js` and fill in:

```js
contact: {
  whatsapp: '919876543210', // digits only, with country code
  email: 'hello@tripmotion.in',
  phone: '+91 98765 43210',
  instagram: 'https://instagram.com/yourhandle',
}
```

Every “Get a quote” button, the floating WhatsApp button and the quotation form then open a prefilled WhatsApp chat automatically. While these are empty, the buttons fall back to the contact form.

## Local development

```bash
npm install
npm run dev
npm run build
```

## Deployment

Pushes to `main` deploy through `.github/workflows/deploy.yml` (GitHub Pages Actions). The app uses `HashRouter` so deep links work without server rewrites.

## Image credits

Fatehpur Sikri and Vrindavan photos via Wikimedia Commons (CC BY-SA). Taj Mahal photos via Unsplash.
