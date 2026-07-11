export type RunItem = {
  title: string
  category: string
  location: string
  detail: string
  image: string
  alt: string
}

export const runs: RunItem[] = [
  {
    title: 'Airport mornings',
    category: 'Airport transfer',
    location: 'Terminal 1 & 2',
    detail:
      'Early check-ins and late arrivals. Bags in the boot, flight tracked from booking through to the kerb.',
    image: '/runs/quay-airport.png',
    alt: 'Airport terminal approach at dusk',
  },
  {
    title: 'City returns',
    category: 'Evening run',
    location: 'Dublin quays',
    detail:
      'Wet roads, late flights, same driver waiting. No surge, no rotating cars — just the run you booked.',
    image: '/runs/quay-night.png',
    alt: 'Wet Dublin quay road at night',
  },
  {
    title: 'Ready at the kerb',
    category: 'Pre-booked',
    location: 'Dublin',
    detail:
      'Date and destination agreed on WhatsApp. Fixed price before you leave the house.',
    image: '/runs/quay-car-dawn.png',
    alt: 'Dark estate car at the kerb on a wet Dublin road at dawn',
  },
]
