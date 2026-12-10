import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Play, ArrowRight } from 'lucide-react'
import AgentDemoModal from './AgentDemoModal'

const SUMMARY_METRICS = [
  {
    key: 'box-1',
    badge: 'Zero Backfill',
    value: '90%+',
    label: 'Clerk Duties Automated',
    detail: 'Handled by an agent operating layer without backfilling the open clerk role.'
  },
  {
    key: 'box-2',
    badge: 'Cost Avoided',
    value: '$60,000/yr',
    label: 'Role Retired',
    detail: '$52K–$60K/yr gross savings across the clerk position, cost allocation, & uptime assurance.'
  },
  {
    key: 'box-3',
    badge: '-40% Process Steps',
    value: '20 → 12',
    label: 'Workflow Steps',
    detail: '3 fragmented manual workflows consolidated into 2 rules-driven flows.'
  },
  {
    key: 'box-4',
    badge: 'Turnover Eliminated',
    topLabel: 'Hiring Cycle:',
    value: 'Ended',
    detail:
      'The position was a revolving door. Hours spent on training along with onboarding costs can now be left in the past.'
  }
]

const MINI_LEDGER_ROWS = [
  {
    id: 'PM-1002',
    sub: 'Lubricate converter',
    hrs: '1.0',
    state: 'clear',
    badge: 'Clear'
  },
  {
    id: 'WOPA-2847',
    sub: '$3,500 labor anomaly',
    hrs: '100.0',
    state: 'hold',
    badge: 'Hold'
  },
  {
    id: 'PM-1004',
    sub: 'Check for leaks',
    hrs: '2.0',
    state: 'clear',
    badge: 'Clear'
  },
  {
    id: 'PM-2000390',
    sub: 'Belt inspection stopped',
    hrs: '—',
    state: 'quiet',
    badge: 'Quiet 92d'
  }
]

function Results() {
  const [isDemoOpen, setIsDemoOpen] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#demo') {
      setIsDemoOpen(true)
    }
  }, [])

  return (
    <section id="results" className="py-16 sm:py-24 px-4 sm:px-6 max-w-5xl mx-auto w-full text-left">
      {/* 1. Section Header & Brief Summary of the Job */}
      <div className="flex flex-col gap-3 sm:gap-4 mb-10 sm:mb-12">
        <span className="font-mono text-xs uppercase tracking-widest text-signal font-bold">
          RESULTS
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase tracking-tighter">
          MEASURED OUTCOMES IN LIVE PRODUCTION
        </h2>
        <div className="flex flex-col gap-4 font-sans text-charcoal/75 text-base sm:text-lg max-w-3xl leading-relaxed">
          <p>
            Labor-to-asset data at this production manufacturer lived in two places that disagreed: legacy ERP tables and manual floor logs. Reconciling them was a 20+ step job for a Maintenance Clerk role ($52K–$60K/yr) that was sitting open.
          </p>
          <p>
            After an intensive audit, we deployed an agent-agnostic operating layer directly on the existing ERP. No migration and no replacement of their existing system. The result is a 12-step workflow, 90%+ of clerk tasks automated, and a human-in-the-loop approval gate before any record posts.
          </p>
        </div>

        <div className="mt-2">
          <Link
            to="/case-study"
            className="brutalist-button w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs py-3.5 px-6 min-h-[48px] rounded-xl"
          >
            View Full Case Study <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* 2. Four Key Outcome Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8 sm:mb-10">
        {SUMMARY_METRICS.map((item) => (
          <div
            key={item.key}
            className="brutalist-card rounded-2xl sm:rounded-3xl p-5 flex flex-col justify-between gap-3 bg-offwhite"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="font-mono text-[10px] uppercase tracking-wider font-bold text-signal bg-signal/10 border border-signal/20 px-2 py-0.5 rounded">
                  {item.badge}
                </span>
              </div>

              {item.topLabel ? (
                <>
                  <div className="font-mono text-xs uppercase tracking-wide font-bold text-charcoal mb-0.5">
                    {item.topLabel}
                  </div>
                  <div className="font-display text-3xl sm:text-[2rem] leading-tight font-bold tracking-tight text-charcoal">
                    {item.value}
                  </div>
                </>
              ) : (
                <>
                  <div className="font-display text-3xl sm:text-[2rem] leading-tight font-bold tracking-tight text-charcoal">
                    {item.value}
                  </div>
                  <div className="font-mono text-xs uppercase tracking-wide font-bold text-charcoal mt-1">
                    {item.label}
                  </div>
                </>
              )}
            </div>

            <p className="font-sans text-xs text-charcoal/70 leading-relaxed border-t border-charcoal/10 pt-2.5">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      {/* 3. Horizontal Interactive Demo Card */}
      <div
        onClick={() => setIsDemoOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setIsDemoOpen(true)
          }
        }}
        role="button"
        tabIndex={0}
        aria-label="View the agent work line by line interactive demo"
        className="group brutalist-card rounded-3xl sm:rounded-[2.5rem] p-0 overflow-hidden cursor-pointer bg-offwhite"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Clean Copy & Launch CTA */}
          <div className="lg:col-span-6 p-6 sm:p-8 md:p-9 flex flex-col justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest font-bold text-signal mb-3">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-signal" />
                </span>
                Interactive Demo
              </span>

              <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight mb-3">
                View The Agent Work Line By Line
              </h3>

              <p className="font-sans text-sm sm:text-base text-charcoal/75 leading-relaxed">
                Click the demo to view the steps the agent takes through the Maintenance Labor Journal—from mechanic grouping and rule-based holds to 6-month quiet-PM detection.
              </p>
            </div>

            <div>
              <span className="brutalist-button w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs py-3.5 px-5 min-h-[48px] rounded-xl group-hover:bg-charcoal transition-colors">
                <Play className="w-3.5 h-3.5 fill-current" />
                Launch Interactive Demo
              </span>
            </div>
          </div>

          {/* Right: Clean Architectural Journal Sheet Preview (Zero Clutter Text) */}
          <div className="lg:col-span-6 bg-paper/45 brutalist-grid border-t-2 lg:border-t-0 lg:border-l-2 border-charcoal p-4 sm:p-7 flex items-center justify-center relative">
            <div className="w-full bg-white border-2 border-charcoal shadow-brutalist rounded-2xl overflow-hidden transition-transform duration-300 group-hover:-translate-y-1">
              {/* Sheet Column Header */}
              <div className="grid grid-cols-[minmax(0,1fr)_44px_76px] sm:grid-cols-[1fr_56px_88px] items-center gap-2 px-3.5 sm:px-4 py-2.5 bg-offwhite border-b-2 border-charcoal font-mono text-[10px] uppercase tracking-wider text-charcoal/55 font-bold">
                <span>Journal Entry</span>
                <span className="text-right">Hrs</span>
                <span className="text-right">Status</span>
              </div>

              {/* Line-by-line Rows */}
              <div className="divide-y divide-charcoal/10">
                {MINI_LEDGER_ROWS.map((row) => (
                  <div
                    key={row.id}
                    className={`grid grid-cols-[minmax(0,1fr)_44px_76px] sm:grid-cols-[1fr_56px_88px] items-center gap-2 px-3.5 sm:px-4 py-2.5 ${
                      row.state === 'hold' ? 'bg-[#E8A400]/15' : 'bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-display text-xs sm:text-sm font-bold text-charcoal truncate">
                        {row.id}
                      </div>
                      <div
                        className={`font-sans text-[11px] truncate ${
                          row.state === 'hold' || row.state === 'quiet'
                            ? 'text-signal font-medium'
                            : 'text-charcoal/55'
                        }`}
                      >
                        {row.sub}
                      </div>
                    </div>

                    <div className="text-right font-mono text-xs font-bold text-charcoal tabular-nums">
                      {row.hrs}
                    </div>

                    <div className="flex justify-end">
                      {row.state === 'hold' ? (
                        <span
                          className="inline-flex items-center gap-1 bg-[#E8A400] text-[#231A00] font-mono font-bold text-[10px] uppercase py-0.5 pr-2 pl-2"
                          style={{
                            clipPath: 'polygon(6px 0, 100% 0, 100% 100%, 6px 100%, 0 50%)'
                          }}
                        >
                          Hold
                        </span>
                      ) : row.state === 'quiet' ? (
                        <span className="font-mono text-[10px] font-bold text-signal whitespace-nowrap">
                          {row.badge}
                        </span>
                      ) : (
                        <span className="font-mono text-[11px] font-bold text-[#1F6B47] whitespace-nowrap">
                          ● Clear
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Horizontal Interactive Demo Overlay */}
      <AgentDemoModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
      />
    </section>
  )
}

export default Results
