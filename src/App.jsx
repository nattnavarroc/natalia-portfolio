import Cursor from './components/Cursor'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Work from './components/Work'
import About from './components/About'
import Services from './components/Services'
import Skills from './components/Skills'
import Philosophy from './components/Philosophy'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      {/* Grain overlay for texture */}
      <div className="grain-overlay" />

      {/* Custom cursor — hidden on touch devices */}
      <div className="hidden md:block">
        <Cursor />
      </div>

      <Navigation />

      <main>
        <Hero />
        <Marquee />
        <Work />
        <About />
        <Philosophy />
        <Services />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
