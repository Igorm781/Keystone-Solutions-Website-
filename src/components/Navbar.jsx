import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { CALENDLY_URL } from './Booking'

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!isMobileMenuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [isMobileMenuOpen])

  const handleNavClick = (e, targetId) => {
    setIsMobileMenuOpen(false)
    if (location.pathname === '/') {
      e.preventDefault()
      const element = document.getElementById(targetId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
        window.history.pushState(null, '', `/#${targetId}`)
      }
    } else {
      e.preventDefault()
      navigate(`/#${targetId}`)
    }
  }

  const isSubPage = location.pathname !== '/'

  return (
    <header className="w-full">
      {/* Navbar Container */}
      <nav
        className={`fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 w-[94%] sm:w-[92%] max-w-5xl px-4 sm:px-6 py-2.5 sm:py-3 rounded-full border transition-all duration-300 ${
          isScrolled || isSubPage
            ? 'bg-offwhite/90 backdrop-blur-md border-charcoal shadow-brutalist text-charcoal'
            : 'bg-transparent border-white/20 text-offwhite'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo / Brand Name */}
          <Link
            to="/"
            onClick={() => {
              setIsMobileMenuOpen(false)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="font-mono text-lg sm:text-xl font-bold tracking-tighter uppercase flex items-center gap-2 group py-1"
          >
            <svg
              className="w-6 h-6 transition-transform duration-300 group-hover:scale-105"
              viewBox="35 50 430 395"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Foundation Pillars */}
              <path d="M 54.90 345.80 A 7.50 7.50 0 0 1 62.40 338.30 L 111.60 338.30 A 7.50 7.50 0 0 1 119.10 345.80 L 119.10 422.10 A 7.50 7.50 0 0 1 111.60 429.60 L 62.40 429.60 A 7.50 7.50 0 0 1 54.90 422.10 Z" fill="currentColor" />
              <path d="M 380.90 345.80 A 7.50 7.50 0 0 1 388.40 338.30 L 437.60 338.30 A 7.50 7.50 0 0 1 445.10 345.80 L 445.10 422.10 A 7.50 7.50 0 0 1 437.60 429.60 L 388.40 429.60 A 7.50 7.50 0 0 1 380.90 422.10 Z" fill="currentColor" />
              {/* Lower Voussoirs */}
              <path d="M 63.85 253.37 A 7.50 7.50 0 0 1 74.34 248.34 L 126.01 272.71 A 7.50 7.50 0 0 1 130.11 281.21 L 124.18 306.42 A 7.50 7.50 0 0 1 116.76 312.20 L 59.35 311.25 A 7.50 7.50 0 0 1 52.18 302.01 Z" fill="currentColor" />
              <path d="M 425.66 248.34 A 7.50 7.50 0 0 1 436.15 253.37 L 447.82 302.01 A 7.50 7.50 0 0 1 440.65 311.25 L 383.24 312.20 A 7.50 7.50 0 0 1 375.82 306.42 L 369.89 281.21 A 7.50 7.50 0 0 1 373.99 272.71 Z" fill="currentColor" />
              {/* Middle Voussoirs */}
              <path d="M 113.22 179.83 A 7.50 7.50 0 0 1 124.83 179.96 L 159.77 223.61 A 7.50 7.50 0 0 1 159.67 233.11 L 142.70 253.44 A 7.50 7.50 0 0 1 133.59 255.35 L 83.18 230.14 A 7.50 7.50 0 0 1 80.78 218.62 Z" fill="currentColor" />
              <path d="M 375.17 179.96 A 7.50 7.50 0 0 1 386.78 179.83 L 419.22 218.62 A 7.50 7.50 0 0 1 416.82 230.14 L 366.41 255.35 A 7.50 7.50 0 0 1 357.30 253.44 L 340.33 233.11 A 7.50 7.50 0 0 1 340.23 223.61 Z" fill="currentColor" />
              {/* Upper Voussoirs */}
              <path d="M 187.45 133.40 A 7.50 7.50 0 0 1 197.87 138.42 L 211.51 193.92 A 7.50 7.50 0 0 1 207.28 202.56 L 182.69 213.55 A 7.50 7.50 0 0 1 173.61 211.18 L 139.53 165.42 A 7.50 7.50 0 0 1 142.41 154.13 Z" fill="currentColor" />
              <path d="M 302.13 138.42 A 7.50 7.50 0 0 1 312.55 133.40 L 357.59 154.13 A 7.50 7.50 0 0 1 360.47 165.42 L 326.39 211.18 A 7.50 7.50 0 0 1 317.31 213.55 L 292.72 202.56 A 7.50 7.50 0 0 1 288.49 193.92 Z" fill="currentColor" />
              {/* Keystone & Crown Bar */}
              <path d="M 217.78 113.86 A 7.50 7.50 0 0 1 225.13 104.90 L 274.87 104.90 A 7.50 7.50 0 0 1 282.22 113.86 L 271.00 170.46 A 7.50 7.50 0 0 1 263.64 176.50 L 236.36 176.50 A 7.50 7.50 0 0 1 229.00 170.46 Z" fill="#E63B2E" />
              <rect x="206" y="65" width="88" height="9" rx="4.5" fill="#E63B2E" />
            </svg>
            KEYSTONE <span className="hidden sm:inline font-sans font-light text-sm tracking-widest opacity-60">SOLUTION</span>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8 font-mono text-sm font-bold uppercase">
            <a
              href="/#how-we-work"
              onClick={(e) => handleNavClick(e, 'how-we-work')}
              className="hover:text-signal transition-colors duration-200 py-1"
            >
              How We Work
            </a>
            <a
              href="/#results"
              onClick={(e) => handleNavClick(e, 'results')}
              className="hover:text-signal transition-colors duration-200 py-1"
            >
              Results
            </a>
            <Link
              to="/case-study"
              className={`hover:text-signal transition-colors duration-200 py-1 ${
                location.pathname === '/case-study' ? 'text-signal border-b border-signal' : ''
              }`}
            >
              Case Study
            </Link>
            <a
              href="/#faq"
              onClick={(e) => handleNavClick(e, 'faq')}
              className="hover:text-signal transition-colors duration-200 py-1"
            >
              FAQ
            </a>
          </div>

          {/* Action CTA Button */}
          <div className="hidden md:block">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full border font-mono text-xs font-bold uppercase transition-all duration-300 scale-100 hover:scale-105 ${
                isScrolled || isSubPage
                  ? 'bg-signal text-offwhite border-charcoal hover:bg-charcoal hover:text-offwhite hover:shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]'
                  : 'bg-offwhite text-charcoal border-transparent hover:bg-signal hover:text-offwhite'
              }`}
            >
              Book a Call <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 -mr-1 min-w-[44px] min-h-[44px] flex items-center justify-center focus:outline-none transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled || isSubPage ? 'text-charcoal' : 'text-offwhite'}`} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 min-h-[100dvh] z-40 bg-charcoal/95 backdrop-blur-md md:hidden flex flex-col justify-center items-center px-6">
          <div className="flex flex-col gap-5 text-center font-display text-2xl font-bold uppercase tracking-wide w-full max-w-xs">
            <a
              href="/#how-we-work"
              onClick={(e) => handleNavClick(e, 'how-we-work')}
              className="text-offwhite hover:text-signal transition-colors py-2"
            >
              How We Work
            </a>
            <a
              href="/#results"
              onClick={(e) => handleNavClick(e, 'results')}
              className="text-offwhite hover:text-signal transition-colors py-2"
            >
              Results
            </a>
            <Link
              to="/case-study"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-offwhite hover:text-signal transition-colors py-2"
            >
              Case Study
            </Link>
            <a
              href="/#faq"
              onClick={(e) => handleNavClick(e, 'faq')}
              className="text-offwhite hover:text-signal transition-colors py-2"
            >
              FAQ
            </a>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-3 w-full py-3.5 px-8 bg-signal text-offwhite border-2 border-offwhite font-mono text-sm font-bold uppercase hover:bg-offwhite hover:text-charcoal transition-all rounded-xl"
            >
              Book a Call
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
