import { driver, whatsappHref } from '../data/driver'
import WhatsAppIcon from './WhatsAppIcon'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="kicker">Pre-booked · Fixed price · No app</div>
        <h1 className="headline">
          Dublin Airport.
          <br />
          <span className="accent">Sorted.</span>
        </h1>
        <p className="lede">
          {driver.name} covers Dublin City, Co. Dublin, and surrounding areas.
          Send him a date and a destination on WhatsApp; he&apos;ll reply with a
          price.
        </p>

        <a
          href={whatsappHref()}
          className="cta"
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          Message {driver.name}
        </a>
        <span className="cta-reply">Usually replies within the hour.</span>
      </div>
    </section>
  )
}
