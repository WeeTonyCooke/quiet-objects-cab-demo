import { driver } from '../data/driver'

export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <span className="credit">
          <a href="https://quietobjects.ie" target="_blank" rel="noreferrer">
            A Quiet Objects template
          </a>
          {' · '}
          Fictional demo
        </span>
        <a href={`tel:${driver.phoneHref}`}>{driver.phoneDisplay}</a>
      </div>
    </footer>
  )
}
