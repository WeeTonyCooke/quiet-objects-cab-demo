import { packages } from '../data/site'
import { packageWhatsappHref } from '../data/driver'

export default function Packages() {
  return (
    <section className="bundles" id="packages">
      <div className="container">
        <div className="bundles-head">
          <h2 className="bundles-title">Commuter Packages</h2>
          <p className="bundles-sub">
            Monthly packages for regular airport travellers. Fixed-rate savings
            applied across all journeys.
          </p>
        </div>

        <div className="bundles-grid">
          {packages.map((pkg) => (
            <div
              className={pkg.featured ? 'bundle featured' : 'bundle'}
              key={pkg.rides}
            >
              {pkg.tag ? <span className="bundle-tag">{pkg.tag}</span> : null}
              <span className="bundle-name">{pkg.name}</span>
              <h3 className="bundle-title">{pkg.title}</h3>
              <p className="bundle-sub">{pkg.sub}</p>
              <div className="bundle-percent">{pkg.percent}</div>
              <p className="bundle-percent-suffix">Reduced rate package</p>
              <p className="bundle-example">
                <span className="e-label">For example</span>
                {pkg.example}
              </p>
              <p className="bundle-desc">{pkg.desc}</p>
              <a
                href={packageWhatsappHref(pkg.rides)}
                className="bundle-cta"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book this package
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
