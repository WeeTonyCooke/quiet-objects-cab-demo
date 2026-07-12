import { driver, whatsappHref } from '../data/driver'
import WhatsAppIcon from './WhatsAppIcon'

export default function StickyCTA() {
  return (
    <a
      href={whatsappHref()}
      className="sticky-cta"
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon />
      Message {driver.name}
    </a>
  )
}
