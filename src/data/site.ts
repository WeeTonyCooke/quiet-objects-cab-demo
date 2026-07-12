export type Service = {
  mark: string
  title: string
  body: string
  jump?: boolean
}

export type Package = {
  name: string
  title: string
  sub: string
  percent: string
  example: string
  desc: string
  rides: number
  featured?: boolean
  tag?: string
}

export const services: Service[] = [
  {
    mark: 'i.',
    title: 'Airport Runs',
    body: 'Reliable airport transfers across Dublin and beyond. Flights tracked from booking through arrival.',
  },
  {
    mark: 'ii.',
    title: 'Further Afield',
    body: 'Weddings, ferry ports, golf outings, and longer-distance travel. By arrangement.',
  },
  {
    mark: 'iii.',
    title: 'Weekly Commuters',
    body: 'Regular commuter travel with flexible pre-paid packages. Priority booking included.',
    jump: true,
  },
]

export const packages: Package[] = [
  {
    name: 'Twice a month',
    title: '4 rides',
    sub: 'Two return journeys per month',
    percent: '10%',
    example: '~€48/ride · ~€192/month',
    desc: 'For occasional business or leisure travel.',
    rides: 4,
  },
  {
    name: 'Weekly return',
    title: '8 rides',
    sub: 'One return journey per week',
    percent: '15%',
    example: '~€45/ride · ~€360/month',
    desc: 'Designed for regular weekly travellers.',
    rides: 8,
    featured: true,
    tag: 'Most Popular',
  },
  {
    name: 'Frequent travel',
    title: '12 rides',
    sub: 'Multiple journeys per week',
    percent: '20%',
    example: '~€42/ride · ~€504/month',
    desc: 'Priority scheduling for frequent flyers.',
    rides: 12,
  },
]
