import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { CALENDLY_URL } from './Booking'

function Footer() {
  const currentYear = new Date().getFullYear()
  const location = useLocation()
  const navigate = useNavigate()

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavClick = (e, targetId) => {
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

  return (
    <footer className="w-full bg-charcoal text-offwhite border-t-2 border-charcoal rounded-t-3xl sm:rounded-t-[3rem] relative overflow-hidden pt-14 sm:pt-16 pb-8 px-4 sm:px-6 md:px-8">
      {/* Background grid texture overlay */}
      <div className="absolute inset-0 brutalist-grid-dark pointer-events-none opacity-20" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 pb-12 border-b border-offwhite/10">
          
          {/* Column 1: Brand & Tagline */}
          <div className="flex flex-col gap-4">
            <Link
              to="/"
              onClick={handleScrollToTop}
              className="font-mono text-2xl font-bold tracking-tighter uppercase flex items-center gap-2 group"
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
            <p className="font-sans text-sm text-offwhite/60 max-w-sm leading-relaxed">
              AI integration & architecture for production manufacturers. We build custom agentic systems that run operations end-to-end.
            </p>
          </div>
          
          {/* Column 2: Navigation Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-signal">Navigation</h4>
            <div className="grid grid-cols-2 gap-2 font-mono text-sm">
              <Link to="/" onClick={handleScrollToTop} className="hover:text-signal transition-colors">Home</Link>
              <Link to="/case-study" className="hover:text-signal transition-colors">Case Study</Link>
              <a href="/#how-we-work" onClick={(e) => handleNavClick(e, 'how-we-work')} className="hover:text-signal transition-colors">How We Work</a>
              <a href="/#results" onClick={(e) => handleNavClick(e, 'results')} className="hover:text-signal transition-colors">Results</a>
              <a href="/#faq" onClick={(e) => handleNavClick(e, 'faq')} className="hover:text-signal transition-colors">FAQ</a>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-signal transition-colors">Book a Call</a>
            </div>
          </div>
          
          {/* Column 3: Contact & Status */}
          <div className="flex flex-col gap-4">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-signal">Contact & Operations</h4>
            
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[10px] text-offwhite/50 uppercase">Direct Architecture Inquiries</span>
              <a 
                href="mailto:architect@keystonesolution.co" 
                className="font-mono text-sm text-offwhite hover:text-signal transition-colors font-bold tracking-tight inline-flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5 text-signal" />
                architect@keystonesolution.co
              </a>
            </div>

            {/* Status indicator with pulsing green dot */}
            <div className="flex items-center gap-3 px-4 py-2 border border-offwhite/10 bg-offwhite/5 rounded-xl w-fit mt-1">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="font-mono text-xs font-bold tracking-wider text-emerald-400">SYSTEM OPERATIONAL</span>
            </div>
            
            <p className="font-mono text-xs text-offwhite/50">
              AI Integration & Architecture for Manufacturers<br />
              Zero migrations • Full code ownership
            </p>
          </div>
          
        </div>
        
        {/* Footer Sub-Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 gap-4 font-mono text-xs text-offwhite/40">
          <div>
            © {currentYear} Keystone Solution. All rights reserved.
          </div>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-offwhite transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-offwhite transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
