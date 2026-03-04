import Navbar from './components/Navbar'
import Hero from './components/Hero'
import NFTCarousel from './components/NFTCarousel'
import Marquee from './components/Marquee'
import FooterSection from './components/FooterSection'

function App() {
  return (
    <div className="min-h-screen bg-doodle-bg font-doodle text-black overflow-x-hidden selection:bg-doodle-purple selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <NFTCarousel />
        <Marquee />
        <FooterSection />
      </main>
    </div>
  )
}

export default App
