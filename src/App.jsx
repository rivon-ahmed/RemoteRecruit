import Navbar from './components/Navbar'
import Hero from './components/Hero'
import GlobalJobBoard from './components/GlobalJobBoard'
import FeeFree from './components/FeeFree'
import ShowcaseTalents from './components/ShowcaseTalents'
import HelpCTA from './components/HelpCTA'
import FAQ from './components/FAQ'
import Pricing from './components/Pricing'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <main id="main-content">
        <Hero />
        <GlobalJobBoard />
        <FeeFree />
        <ShowcaseTalents />
        <HelpCTA />
        <FAQ />
        <Pricing />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
