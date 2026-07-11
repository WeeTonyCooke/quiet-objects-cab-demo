export type Driver = {
  name: string
  trade: string
  area: string
  shortArea: string
  serviceAreas: string[]
  trustSignals: string[]
  phoneDisplay: string
  phoneHref: string
  whatsapp: string
}

/** Fictional demo identity — not a live business. */
export const driver: Driver = {
  name: 'Seán',
  trade: 'Quay Cars',
  area: 'Dublin City, Co. Dublin, and surrounding areas',
  shortArea: 'Dublin',
  serviceAreas: ['Dublin City', 'Co. Dublin', 'Airport', 'Further afield'],
  trustSignals: [
    'Same driver every time',
    'Fixed price before you travel',
    'No app',
    'Flights tracked',
  ],
  phoneDisplay: '+353 87 555 0198',
  phoneHref: '+353875550198',
  whatsapp: '353875550198',
}

export const whatsappMessage = encodeURIComponent(
  `Hi Seán, I'd like to book a run.

Date:
From:
To:
Flight / notes:

`,
)

export function whatsappHref() {
  return `https://wa.me/${driver.whatsapp}?text=${whatsappMessage}`
}
