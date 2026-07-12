import { services } from '../data/site'

export default function Services() {
  return (
    <section className="services">
      <div className="container">
        <div className="services-head">
          <h2 className="services-title">Three kinds of run</h2>
          <p className="services-sub">
            Airport transfers, longer-distance journeys, and commuter bookings.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <span className="mark">{service.mark}</span>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
              {service.jump ? (
                <a href="#packages" className="jump">
                  See packages ↓
                </a>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
