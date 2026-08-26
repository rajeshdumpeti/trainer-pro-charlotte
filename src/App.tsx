import { Header } from './components/navigation/Header'
import { HeroSection } from './components/sections/HeroSection'
import { AboutSection, CredentialsSection, GoalsSection, PhilosophySection, ProgramsSection, TrustStrip } from './components/sections/StorySections'
import { FAQSection, FinalCTA, ProcessSection, ResultsSection, SocialSection } from './components/sections/ConversionSections'
import { Footer } from './components/layout/Footer'
import { MobileCTA } from './components/layout/MobileCTA'
import './index.css'

function App() {
  return <>
    <a className="skip-link" href="#main">Skip to main content</a>
    <Header />
    <main id="main">
      <HeroSection /><TrustStrip /><AboutSection /><GoalsSection /><ProgramsSection />
      <ResultsSection /><ProcessSection /><PhilosophySection /><CredentialsSection />
      <SocialSection /><FAQSection /><FinalCTA />
    </main>
    <Footer /><MobileCTA />
  </>
}

export default App
