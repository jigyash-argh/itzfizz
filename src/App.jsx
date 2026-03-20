import Cursor        from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import Noise          from './components/Noise'
import Navbar         from './components/Navbar'
import Hero           from './components/Hero'
import Ticker         from './components/Ticker'
import About          from './components/About'
import Services       from './components/Services'
import Stats          from './components/Stats'
import Footer         from './components/Footer'

export default function App() {
  return (
    <>
      {/* Global overlays */}
      <Cursor />
      <ScrollProgress />
      <Noise />

      {/* Page */}
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Services />
        <Stats />
      </main>
      <Footer />
    </>
  )
}
