import ShopFront from './components/ShopFront'
import Hero from './components/Hero'
import Services from './components/Services'
import Packages from './components/Packages'
import Who from './components/Who'
import Footer from './components/Footer'
import StickyCTA from './components/StickyCTA'

export default function App() {
  return (
    <>
      <ShopFront />
      <main>
        <Hero />
        <Services />
        <Packages />
        <Who />
      </main>
      <Footer />
      <StickyCTA />
    </>
  )
}
