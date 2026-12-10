import { ArrowUpRight, Mail } from 'lucide-react'

export const CALENDLY_URL = 'https://calendly.com/architect-keystonesolution/30min'

function Booking() {
  return (
    <section id="book" className="py-16 sm:py-24 px-4 sm:px-6 max-w-5xl mx-auto w-full">
      <div className="relative w-full p-8 sm:p-10 md:p-14 bg-offwhite brutalist-border rounded-3xl sm:rounded-[3rem] shadow-brutalist overflow-hidden">
        {/* Subtle architectural grid texture */}
        <div className="absolute inset-0 brutalist-grid opacity-20 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 text-left">
          {/* Left Copy */}
          <div className="max-w-xl">
            <span className="font-mono text-xs uppercase tracking-widest text-signal font-bold inline-flex items-center gap-2 mb-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-signal" />
              </span>
              Next Action
            </span>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase tracking-tighter mb-3 leading-none">
              BUILD A LIGHTER STACK
            </h2>

            <p className="font-sans text-charcoal/75 text-base sm:text-lg leading-relaxed">
              Pick a time directly on our calendar to walk through your bottlenecks and see what an agentic operating layer can automate on your existing systems.
            </p>
          </div>

          {/* Right Direct Calendly CTA + Email Fallback */}
          <div className="w-full md:w-auto flex flex-col items-stretch md:items-end gap-3 flex-shrink-0">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="brutalist-button inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-xs sm:text-sm whitespace-nowrap"
            >
              Book a Call <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="mailto:architect@keystonesolution.co"
              className="inline-flex items-center justify-center md:justify-end gap-1.5 font-mono text-[11px] text-charcoal/60 hover:text-signal transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-signal" />
              architect@keystonesolution.co
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Booking
