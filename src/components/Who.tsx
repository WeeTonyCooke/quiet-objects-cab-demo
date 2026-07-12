import { driver } from '../data/driver'

export default function Who() {
  return (
    <section className="who">
      <div className="container">
        <h2 className="who-head">Who&apos;s driving?</h2>
        <div className="who-text">
          <p>
            <strong>{driver.name}.</strong> Driving across Dublin and surrounding
            areas for over twenty years. The same driver every time.
          </p>
          <p>
            Message him directly for bookings and pricing. If he&apos;s at the
            wheel, he&apos;ll reply once safely parked.
          </p>
        </div>
      </div>
    </section>
  )
}
