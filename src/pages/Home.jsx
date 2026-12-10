import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Preloader from '../components/Preloader'
import Results from '../components/Results'
import Protocol from '../components/Protocol'
import FAQ from '../components/FAQ'
import Booking from '../components/Booking'
import Footer from '../components/Footer'
import { useSeo } from '../seo/useSeo'

let hasPlayedPreloaderInSession = false

function Home() {
  useSeo('/')
  const location = useLocation()
  const navigate = useNavigate()
  const [showPreloader, setShowPreloader] = useState(() => !hasPlayedPreloaderInSession)
  const [heroReady, setHeroReady] = useState(() => hasPlayedPreloaderInSession)

  const handleRevealStart = useCallback(() => {
    setHeroReady(true)
  }, [])

  const handlePreloaderComplete = useCallback(() => {
    hasPlayedPreloaderInSession = true
    setShowPreloader(false)
  }, [])

  useEffect(() => {
    if (location.hash === '#privacy') {
      navigate('/privacy', { replace: true })
    } else if (location.hash === '#terms') {
      navigate('/terms', { replace: true })
    } else if (location.hash) {
      const id = location.hash.replace('#', '')
      requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      })
    }
  }, [location.hash, navigate])
  return (
    <div className="min-h-screen bg-offwhite text-charcoal relative flex flex-col items-center">
      {/* Keystone Arch Assembly Pre-loader */}
      {showPreloader && (
        <Preloader
          onRevealStart={handleRevealStart}
          onComplete={handlePreloaderComplete}
        />
      )}

      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="w-full flex-grow flex flex-col items-center">
        {/* 1. Hero Shot */}
        <Hero isReady={heroReady} />

        {/* 2. Process Protocol Roadmap */}
        <Protocol />

        {/* 3. Results & Interactive Agent Routine Demo */}
        <Results />

        {/* 4. FAQ Block */}
        <FAQ />

        {/* 5. Call Booking Schedule */}
        <Booking />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default Home
