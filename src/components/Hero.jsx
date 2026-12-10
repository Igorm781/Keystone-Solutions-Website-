import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { CALENDLY_URL } from './Booking'

function Hero({ isReady = true }) {
  const heroRef = useRef(null)
  const title1Ref = useRef(null)
  const title2Ref = useRef(null)
  const subRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!isReady) {
        gsap.set([title1Ref.current, title2Ref.current], { y: 60, opacity: 0 })
        gsap.set([subRef.current, ctaRef.current], { y: 30, opacity: 0 })
        return
      }

      // Stagger entrance of text parts
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1.1 } })

      tl.fromTo(title1Ref.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1 }, 0.1)
        .fromTo(title2Ref.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1 }, 0.28)
        .fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1 }, 0.46)
        .fromTo(ctaRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1 }, 0.62)
    }, heroRef)

    return () => ctx.revert()
  }, [isReady])

  const handleScrollToHowWeWork = (e) => {
    e.preventDefault()
    const sectionElement = document.getElementById('how-we-work')
    if (sectionElement) {
      sectionElement.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100dvh] w-full flex flex-col justify-center items-center bg-charcoal text-offwhite overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20 md:pt-40 md:pb-24"
    >
      {/* Background Image with Brutalist Industrial Texture & heavy gradient overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity scale-105"
        style={{
          backgroundImage: `url('/keystone_hero_workbench.webp')`,
        }}
      />

      {/* Dark overlay gradients (top shadow & heavy bottom/side shadow) */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-transparent to-transparent" />

      {/* Grid line helper overlay */}
      <div className="absolute inset-0 brutalist-grid-dark pointer-events-none opacity-10" />

      {/* Hero Content Area */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-8 md:px-12 flex flex-col gap-5 sm:gap-6 items-start">
        {/* Massive H1 Contrast */}
        <h1 className="leading-[1.05] max-w-4xl text-left select-none">
          <span
            ref={title1Ref}
            className="block font-display font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl uppercase tracking-tighter"
          >
            Redesign your
          </span>
          <span
            ref={title2Ref}
            className="block font-serif italic text-[2.6rem] sm:text-7xl md:text-8xl lg:text-[7rem] xl:text-[7.5rem] text-signal mt-1 sm:mt-3 pl-0.5 sm:pl-3 leading-[0.98] sm:leading-[0.95]"
          >
            Manufacturing Operations
          </span>
        </h1>

        {/* Subhead descriptor in Manrope */}
        <p
          ref={subRef}
          className="font-sans text-sm sm:text-base md:text-lg font-normal text-offwhite/80 max-w-2xl leading-relaxed text-left mt-1 sm:mt-2"
        >
          We streamline your workflows by building custom agentic solutions tailored to your everyday challenges—helping you automate operations, reduce costs, and free your team from repeat work.
        </p>

        {/* CTA triggers */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-3 sm:mt-4 w-full sm:w-auto"
        >
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="brutalist-button w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[48px] text-center"
          >
            Book a Call <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href="#how-we-work"
            onClick={handleScrollToHowWeWork}
            className="brutalist-button-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] text-center"
          >
            How We Work <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
