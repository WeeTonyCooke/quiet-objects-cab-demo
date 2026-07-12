export type Driver = {
  name: string
  trade: string
  phoneDisplay: string
  phoneHref: string
  whatsapp: string
}

/** Fictional demo identity — not a live business. */
export const driver: Driver = {
  name: 'Seán',
  trade: 'Quay Cars',
  phoneDisplay: '+353 87 555 0198',
  phoneHref: '+353875550198',
  whatsapp: '353875550198',
}

export const whatsappMessage = encodeURIComponent(
  `Hi Seán, I'd like to book a run for [date] [from] → [to]`,
)

export function whatsappHref(message?: string) {
  const text = message ?? whatsappMessage
  return `https://wa.me/${driver.whatsapp}?text=${text}`
}

export function packageWhatsappHref(rides: number) {
  return whatsappHref(
    encodeURIComponent(
      `Hi Seán, I'd like the ${rides}-ride package. Start date: [date]`,
    ),
  )
}
