import { useState, useEffect, useRef, useCallback } from 'react'
import { X, ArrowLeft, ArrowRight, RotateCcw, ArrowUpRight } from 'lucide-react'
import { CALENDLY_URL } from './Booking'

const AS_OF = '2026-09-16'
const HISTORY_LINES = 275

const BATCH = [
  {
    line_no: 1000,
    work_order_no: 'PM-1001',
    type: 'PM',
    asset: 2000143,
    employee: 4545,
    task: 'Do the paper cutting test monthly',
    mechanic_note: 'Equipamento inspecionadoe liberado',
    hours: 0.0,
    labor_cost: 0.0,
    posting_date: '2026-09-16'
  },
  {
    line_no: 1200,
    work_order_no: 'PM-1002',
    type: 'PM',
    asset: 2000151,
    employee: 5454,
    task: 'Bi-Monthly: Lubricate the converter',
    mechanic_note: 'Equipamento inspecionadoe liberado',
    hours: 1.0,
    labor_cost: 35.0,
    posting_date: '2026-09-16'
  },
  {
    line_no: 1300,
    work_order_no: 'WO-89631',
    type: 'WO',
    asset: 2000161,
    employee: 4883,
    task: 'General Start-up',
    mechanic_note: 'Equipamento inspecionadoe liberado',
    hours: 1.5,
    labor_cost: 52.5,
    posting_date: '2026-09-14'
  },
  {
    line_no: 1400,
    work_order_no: 'PM-1004',
    type: 'PM',
    asset: 2000172,
    employee: 4883,
    task: 'Check for leaks',
    mechanic_note: 'Equipamento inspecionadoe liberado',
    hours: 2.0,
    labor_cost: 70.0,
    posting_date: '2026-09-16'
  },
  {
    line_no: 1500,
    work_order_no: 'PM-1005',
    type: 'PM',
    asset: 2000058,
    employee: 5613,
    task: 'Check all bread pickers',
    mechanic_note: 'Equipamento inspecionadoe liberado',
    hours: 2.5,
    labor_cost: 87.5,
    posting_date: '2026-09-16'
  },
  {
    line_no: 1600,
    work_order_no: 'WOPA-2486',
    type: 'WOPA',
    asset: 2000390,
    employee: 5613,
    task: 'Checar belts está pulando dente',
    mechanic_note: 'Equipamento inspecionadoe liberado',
    hours: 3.0,
    labor_cost: 105.0,
    posting_date: '2026-09-13'
  },
  {
    line_no: 1700,
    work_order_no: 'PM-1007',
    type: 'PM',
    asset: 2000143,
    employee: 4883,
    task: 'Paper cutting test',
    mechanic_note: 'Equipamento inspecionadoe liberado',
    hours: 3.5,
    labor_cost: 122.5,
    posting_date: '2026-09-16'
  },
  {
    line_no: 1800,
    work_order_no: 'WOPA-2847',
    type: 'WOPA',
    asset: 2000143,
    employee: 5613,
    task: 'Lubricate Bi-Monthly',
    mechanic_note: 'Equipamento inspecionadoe liberado',
    hours: 100.0,
    labor_cost: 3500.0,
    posting_date: '2026-09-11'
  },
  {
    line_no: 1900,
    work_order_no: 'PM-1009',
    type: 'PM',
    asset: 2000143,
    employee: 5454,
    task: 'Inspect Conveyor',
    mechanic_note: 'Equipamento inspecionadoe liberado',
    hours: 4.0,
    labor_cost: 140.0,
    posting_date: '2026-09-16'
  },
  {
    line_no: 2000,
    work_order_no: 'PM-1010',
    type: 'PM',
    asset: 2000145,
    employee: 5454,
    task: 'Weekly Testing',
    mechanic_note: 'Equipamento inspecionadoe liberado',
    hours: 5.0,
    labor_cost: 175.0,
    posting_date: '2026-09-16'
  }
]

const VALIDATION_RESULTS = [
  {
    line_no: 1000,
    work_order_no: 'PM-1001',
    status: 'HOLD',
    reasons: [
      '0 hours logged: completion with no labor behind it',
      'Possible double PM with PM-1007 on asset 2000143 (task overlap 100%, different Sub-PM numbers)'
    ]
  },
  { line_no: 1200, work_order_no: 'PM-1002', status: 'CLEAR', reasons: [] },
  { line_no: 1300, work_order_no: 'WO-89631', status: 'CLEAR', reasons: [] },
  { line_no: 1400, work_order_no: 'PM-1004', status: 'CLEAR', reasons: [] },
  { line_no: 1500, work_order_no: 'PM-1005', status: 'CLEAR', reasons: [] },
  { line_no: 1600, work_order_no: 'WOPA-2486', status: 'CLEAR', reasons: [] },
  {
    line_no: 1700,
    work_order_no: 'PM-1007',
    status: 'HOLD',
    reasons: [
      'Possible double PM with PM-1001 on asset 2000143 (task overlap 100%, different Sub-PM numbers)'
    ]
  },
  {
    line_no: 1800,
    work_order_no: 'WOPA-2847',
    status: 'HOLD',
    reasons: ['100 hours on one line exceeds 12 ($3,500.00 of labor)']
  },
  { line_no: 1900, work_order_no: 'PM-1009', status: 'CLEAR', reasons: [] },
  { line_no: 2000, work_order_no: 'PM-1010', status: 'CLEAR', reasons: [] }
]

const HELD_SET = new Set([1000, 1700, 1800])
const WHY_BY_LINE = Object.fromEntries(VALIDATION_RESULTS.map((r) => [r.line_no, r.reasons]))
const BY_LINE = Object.fromEntries(BATCH.map((l) => [l.line_no, l]))
const CLEAR_LINES = BATCH.filter((l) => !HELD_SET.has(l.line_no))
const EMPLOYEES = [...new Set(BATCH.map((l) => l.employee))]

const EN = {
  'Equipamento inspecionadoe liberado': 'Equipment inspected and released',
  'Checar belts está pulando dente': 'Check belts, skipping a tooth',
  'Ajustar corrente': 'Adjust chain',
  'Sensor não está lendo': 'Sensor not reading',
  'Motor fazendo barulho': 'Motor making noise',
  'Correia da esteira desalinhada': 'Conveyor belt misaligned',
  'Vazamento de óleo na bomba': 'Oil leak at the pump',
  'Trocar rolamento': 'Replace bearing'
}

const TIMELINE = [
  {
    asset: 2000143,
    task: 'Bi-Monthly: Lubricate the main drive',
    dates: ['2026-01-13', '2026-03-17', '2026-05-14'],
    quiet: true,
    usual: 60.5,
    last: '2026-05-14',
    expected_by: '2026-07-13',
    days_since: 125,
    wopas: [
      { no: 'WOPA-2138', date: '2026-08-17', task: 'Ajustar corrente', hours: 0.5 },
      { no: 'WOPA-2847', date: '2026-09-11', task: 'Lubricate Bi-Monthly', hours: 100.0 }
    ]
  },
  {
    asset: 2000161,
    task: 'Inspect every Saturday',
    dates: [
      '2026-01-11', '2026-01-18', '2026-01-24', '2026-02-01', '2026-02-08', '2026-02-14',
      '2026-02-21', '2026-02-28', '2026-03-07', '2026-03-14', '2026-03-21', '2026-03-28',
      '2026-04-04', '2026-04-12', '2026-04-19', '2026-04-25', '2026-05-03', '2026-05-09',
      '2026-05-16', '2026-05-24', '2026-05-30', '2026-06-06', '2026-06-13', '2026-06-20',
      '2026-06-27', '2026-07-04', '2026-07-12', '2026-07-18', '2026-07-25'
    ],
    quiet: true,
    usual: 7.0,
    last: '2026-07-25',
    expected_by: '2026-08-01',
    days_since: 53,
    wopas: [
      { no: 'WOPA-2137', date: '2026-08-15', task: 'Sensor não está lendo', hours: 2.0 },
      { no: 'WOPA-2139', date: '2026-08-20', task: 'Motor fazendo barulho', hours: 2.0 }
    ]
  },
  {
    asset: 2000390,
    task: 'Inspect monthly, the plastic belt',
    dates: ['2026-01-16', '2026-02-15', '2026-03-16', '2026-04-16', '2026-05-16', '2026-06-16'],
    quiet: true,
    usual: 30,
    last: '2026-06-16',
    expected_by: '2026-07-16',
    days_since: 92,
    wopas: [
      { no: 'WOPA-2135', date: '2026-08-12', task: 'Correia da esteira desalinhada', hours: 2.0 },
      { no: 'WOPA-2141', date: '2026-08-27', task: 'Belt slipping, re-tension', hours: 1.5 },
      { no: 'WOPA-2486', date: '2026-09-13', task: 'Checar belts está pulando dente', hours: 3.0 }
    ]
  },
  {
    asset: 2000058,
    task: 'Check all bread pickers',
    dates: [
      '2026-01-08', '2026-02-08', '2026-03-09', '2026-04-08', '2026-05-09',
      '2026-06-07', '2026-07-07', '2026-08-07', '2026-09-06', '2026-09-16'
    ],
    quiet: false,
    wopas: []
  },
  {
    asset: 2000143,
    task: 'Inspect Conveyor',
    dates: [
      '2026-01-09', '2026-01-24', '2026-02-06', '2026-02-21', '2026-03-05',
      '2026-03-18', '2026-04-03', '2026-04-16', '2026-05-01', '2026-05-13',
      '2026-05-27', '2026-06-10', '2026-06-26', '2026-07-10', '2026-07-22',
      '2026-08-08', '2026-08-20', '2026-09-05', '2026-09-16'
    ],
    quiet: false,
    wopas: []
  },
  {
    asset: 2000143,
    task: 'Do the paper cutting test monthly',
    dates: [
      '2026-01-11', '2026-02-11', '2026-03-13', '2026-04-12', '2026-05-13',
      '2026-06-13', '2026-07-13', '2026-08-12', '2026-09-09', '2026-09-16'
    ],
    quiet: false,
    wopas: []
  },
  {
    asset: 2000145,
    task: 'Weekly Testing',
    dates: [
      '2026-01-07', '2026-01-15', '2026-01-21', '2026-01-29', '2026-02-04',
      '2026-02-11', '2026-02-18', '2026-02-26', '2026-03-05', '2026-03-12',
      '2026-03-19', '2026-03-25', '2026-04-01', '2026-04-08', '2026-04-15',
      '2026-04-22', '2026-04-29', '2026-05-07', '2026-05-13', '2026-05-20',
      '2026-05-28', '2026-06-04', '2026-06-10', '2026-06-18', '2026-06-24',
      '2026-07-02', '2026-07-09', '2026-07-16', '2026-07-23', '2026-07-30',
      '2026-08-05', '2026-08-13', '2026-08-19', '2026-08-27', '2026-09-02',
      '2026-09-10', '2026-09-16'
    ],
    quiet: false,
    wopas: []
  },
  {
    asset: 2000151,
    task: 'Bi-Monthly: Lubricate the converter',
    dates: ['2026-01-21', '2026-03-20', '2026-05-19', '2026-07-19', '2026-09-16'],
    quiet: false,
    wopas: []
  },
  {
    asset: 2000172,
    task: 'Check for leaks',
    dates: [
      '2026-01-07', '2026-01-14', '2026-01-20', '2026-01-27', '2026-02-03',
      '2026-02-10', '2026-02-18', '2026-02-24', '2026-03-03', '2026-03-10',
      '2026-03-17', '2026-03-24', '2026-03-31', '2026-04-08', '2026-04-14',
      '2026-04-21', '2026-04-28', '2026-05-05', '2026-05-13', '2026-05-19',
      '2026-05-26', '2026-06-02', '2026-06-09', '2026-06-17', '2026-06-24',
      '2026-06-30', '2026-07-07', '2026-07-14', '2026-07-22', '2026-07-29',
      '2026-08-05', '2026-08-11', '2026-08-19', '2026-08-26', '2026-09-01',
      '2026-09-08', '2026-09-16'
    ],
    quiet: false,
    wopas: []
  }
]

const QUIET = TIMELINE.filter((r) => r.quiet)

const STORY_LINES = {
  2000390:
    'The belt inspection ran every month until June, then stopped coming back. Since then the mechanics have logged three unplanned belt repairs on the same asset, including one this week.',
  2000143:
    'The main drive lubrication stopped after May. This week a mechanic logged the same job as an unplanned work order, with 100 hours on it.',
  2000161:
    'The Saturday inspection ran every week until late July. Nothing in the system shows that it stopped.'
}

const STEPS = [
  'PM generated',
  'Mechanic opens it in PowerApp',
  'Job completed',
  'Line lands in the labor journal',
  'Sort by mechanic',
  'Copy each line into a work order',
  'Post the journal',
  'Reset each PM so it recurs'
]

const SCREEN_CONFIG = [
  { track: [], risk: [] },
  { track: [5, 6, 7, 8], risk: [6, 8] },
  { track: [5], risk: [] },
  { track: [5, 6], risk: [] },
  { track: [8], risk: [8] },
  { track: [6], risk: [], gate: 'create' },
  { track: [7], risk: [], gate: 'post' },
  { track: [8], risk: [], gate: 'reset' },
  { track: [5, 6, 7, 8], risk: [] },
  { track: [], risk: [] }
]

const money = (n) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

function JournalTable({ showChecks }) {
  return (
    <div className="overflow-x-auto bg-white border border-charcoal">
      <table className="w-full min-w-[640px] border-collapse text-[14.5px]">
        <thead>
          <tr className="border-b border-charcoal font-mono text-[11px] uppercase tracking-[0.07em] text-[#6E6A63]">
            <th className="py-2.5 px-3 text-left font-normal">Work order</th>
            <th className="py-2.5 px-3 text-left font-normal">Type</th>
            <th className="py-2.5 px-3 text-left font-normal">Asset</th>
            <th className="py-2.5 px-3 text-left font-normal">Task</th>
            <th className="py-2.5 px-3 text-right font-normal">Hours</th>
            <th className="py-2.5 px-3 text-right font-normal">Labor</th>
            {showChecks && <th className="py-2.5 px-3 text-left font-normal">Check</th>}
          </tr>
        </thead>
        <tbody>
          {EMPLOYEES.map((emp) => {
            const lines = BATCH.filter((l) => l.employee === emp)
            return [
              <tr
                key={`emp-${emp}`}
                className="bg-offwhite border-b border-[#D7D2C7] font-mono text-[11.5px] font-bold uppercase tracking-[0.08em] text-charcoal"
              >
                <td colSpan={showChecks ? 7 : 6} className="py-1.5 px-3">
                  Mechanic {emp}, {lines.length} {lines.length > 1 ? 'lines' : 'line'}
                </td>
              </tr>,
              ...lines.map((l) => {
                const isHeld = showChecks && HELD_SET.has(l.line_no)
                const enText = EN[l.task]
                const reasons = isHeld ? WHY_BY_LINE[l.line_no] : []

                return (
                  <tr
                    key={l.line_no}
                    className={`border-b border-[#D7D2C7] align-top ${
                      isHeld ? 'bg-[#E8A400]/15' : 'bg-white'
                    }`}
                  >
                    <td className="py-2.5 px-3 whitespace-nowrap font-display font-bold text-charcoal">
                      {l.work_order_no}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="inline-block font-mono font-bold text-[10.5px] tracking-[0.05em] px-1.5 py-0.5 border border-charcoal">
                        {l.type}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-display text-charcoal">{l.asset}</td>
                    <td className="py-2.5 px-3">
                      <span className="text-charcoal">{l.task}</span>
                      {enText && (
                        <span className="block text-[#6E6A63] text-[13.5px]">{enText}</span>
                      )}
                      {reasons.map((r, idx) => (
                        <span key={idx} className="block text-signal text-[13.5px] mt-0.5">
                          {r}
                        </span>
                      ))}
                    </td>
                    <td className="py-2.5 px-3 text-right tabular-nums">{l.hours}</td>
                    <td className="py-2.5 px-3 text-right tabular-nums">{money(l.labor_cost)}</td>
                    {showChecks && (
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        {isHeld ? (
                          <span
                            className="inline-flex items-center gap-1.5 bg-[#E8A400] text-[#231A00] font-mono font-bold text-[11px] tracking-[0.06em] uppercase py-0.5 pr-2.5 pl-2"
                            style={{
                              clipPath: 'polygon(8px 0, 100% 0, 100% 100%, 8px 100%, 0 50%)'
                            }}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-white ml-1" />
                            Hold
                          </span>
                        ) : (
                          <span className="text-[#1F6B47] font-semibold text-[14px]">
                            ● Clear
                          </span>
                        )}
                      </td>
                    )}
                  </tr>
                )
              })
            ]
          })}
        </tbody>
      </table>
    </div>
  )
}

function TimelineSvg({ selectedAsset, onSelectAsset }) {
  const DAY = 86400000
  const t0 = new Date('2026-01-01').getTime()
  const today = new Date(AS_OF).getTime()
  const tEnd = today + 7 * DAY
  const W = 1000
  const L = 290
  const R = 110
  const rowH = 42
  const top = 30
  const H = top + TIMELINE.length * rowH + 6

  const x = (d) => L + ((new Date(d).getTime() - t0) / (tEnd - t0)) * (W - L - R)
  const tx = x(AS_OF)
  const months = [
    '2026-01-01', '2026-02-01', '2026-03-01', '2026-04-01',
    '2026-05-01', '2026-06-01', '2026-07-01', '2026-08-01'
  ]

  return (
    <div className="bg-white border border-charcoal px-2 pt-3 pb-1.5 overflow-x-auto">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Completions of each recurring PM since January"
        className="block w-full min-w-[720px] h-auto"
      >
        {months.map((m) => {
          const mx = x(m)
          const label = new Date(m).toLocaleString('en-US', {
            month: 'short',
            timeZone: 'UTC'
          })
          return (
            <g key={m}>
              <line x1={mx} x2={mx} y1={top - 6} y2={H} stroke="#D7D2C7" />
              <text
                x={mx + 5}
                y={top - 12}
                fontSize="12"
                fontFamily="Space Grotesk, sans-serif"
                fill="#6E6A63"
              >
                {label}
              </text>
            </g>
          )
        })}

        <line x1={tx} x2={tx} y1={top - 6} y2={H} stroke="#111111" strokeWidth="1.5" />
        <text
          x={tx + 5}
          y={top - 12}
          fontSize="12"
          fontFamily="Space Grotesk, sans-serif"
          fontWeight="600"
          fill="#111111"
        >
          Today
        </text>

        {TIMELINE.map((r, k) => {
          const rowY = top + k * rowH
          const dotY = rowY + 18
          const wopaY = rowY + 31
          const isSelected = r.quiet && String(r.asset) === String(selectedAsset)

          // Expected-but-never-logged dates, thinned backwards so circles never collide
          const keep = []
          const wopaPoints = []
          if (r.quiet) {
            const step = r.usual * DAY
            const due = []
            for (let d = new Date(r.last).getTime() + step; d <= today; d += step) {
              due.push(L + ((d - t0) / (tEnd - t0)) * (W - L - R))
            }
            for (let i = due.length - 1; i >= 0; i--) {
              if (!keep.length || keep[keep.length - 1] - due[i] >= 16) {
                keep.push(due[i])
              }
            }

            let prevWx = -99
            r.wopas.forEach((w) => {
              const wx = Math.max(x(w.date), prevWx + 14)
              prevWx = wx
              wopaPoints.push({ ...w, wx })
            })
          }

          return (
            <g
              key={`${r.asset}-${r.task}`}
              onClick={r.quiet ? () => onSelectAsset(String(r.asset)) : undefined}
              onKeyDown={
                r.quiet
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        onSelectAsset(String(r.asset))
                      }
                    }
                  : undefined
              }
              tabIndex={r.quiet ? 0 : undefined}
              role={r.quiet ? 'button' : undefined}
              className={r.quiet ? 'cursor-pointer group' : ''}
            >
              <rect
                x="0"
                y={rowY}
                width={W}
                height={rowH}
                fill={isSelected ? 'rgba(230, 59, 46, 0.09)' : 'transparent'}
                className={r.quiet ? 'hover:fill-[#E63B2E]/[0.09] transition-colors' : ''}
              />
              {k > 0 && (
                <line
                  x1="0"
                  x2={W}
                  y1={rowY}
                  y2={rowY}
                  stroke="#D7D2C7"
                  strokeOpacity="0.6"
                />
              )}
              <text
                x="8"
                y={rowY + 19}
                fontSize="14"
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="600"
                fill="#111111"
              >
                {r.task.length > 34 ? `${r.task.slice(0, 33)}…` : r.task}
              </text>
              <text
                x="8"
                y={rowY + 34}
                fontSize="12"
                fontFamily="Space Grotesk, sans-serif"
                fill="#6E6A63"
              >
                Asset {r.asset}
              </text>

              {r.quiet && (
                <line
                  x1={x(r.last)}
                  x2={tx}
                  y1={dotY}
                  y2={dotY}
                  stroke="#E63B2E"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                  strokeDasharray="2 4"
                />
              )}

              {r.dates.map((d) => (
                <circle key={d} cx={x(d)} cy={dotY} r="4.5" fill="#111111" />
              ))}

              {keep.map((cx) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy={dotY}
                  r="6"
                  fill="none"
                  stroke="#E63B2E"
                  strokeWidth="2"
                  strokeDasharray="3 2.5"
                />
              ))}

              {wopaPoints.map((w) => (
                <path
                  key={w.no}
                  d={`M${w.wx} ${wopaY - 6} L${w.wx + 6.5} ${wopaY + 5} L${w.wx - 6.5} ${wopaY + 5} Z`}
                  fill="#E8A400"
                  stroke="#231A00"
                  strokeWidth="1"
                >
                  <title>{`${w.no}: ${EN[w.task] || w.task}`}</title>
                </path>
              ))}

              {r.quiet ? (
                <text
                  x={W - 8}
                  y={rowY + 25}
                  fontSize="13"
                  fontFamily="Space Grotesk, sans-serif"
                  fontWeight="600"
                  textAnchor="end"
                  fill="#E63B2E"
                >
                  Quiet {r.days_since} days
                </text>
              ) : (
                <text
                  x={W - 8}
                  y={rowY + 25}
                  fontSize="13"
                  fontFamily="Space Grotesk, sans-serif"
                  textAnchor="end"
                  fill="#1F6B47"
                >
                  On schedule
                </text>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

function AgentDemoModal({ isOpen, onClose }) {
  const [screenIdx, setScreenIdx] = useState(0)
  const [selectedAsset, setSelectedAsset] = useState('2000390')

  // Gate 1: Create work orders
  const [checkedCreate, setCheckedCreate] = useState(
    () => new Set(CLEAR_LINES.map((l) => l.work_order_no))
  )
  const [createdMap, setCreatedMap] = useState({})
  const [createStatusMap, setCreateStatusMap] = useState({})
  const [isCreating, setIsCreating] = useState(false)
  const [createDone, setCreateDone] = useState(false)

  // Gate 2: Post journal
  const [checkedPost, setCheckedPost] = useState(() => new Set())
  const [postedLines, setPostedLines] = useState([])
  const [isPosting, setIsPosting] = useState(false)
  const [postDone, setPostDone] = useState(false)

  // Gate 3: Reset PMs
  const [checkedReset, setCheckedReset] = useState(() => new Set())
  const [resetList, setResetList] = useState([])
  const [resetDeclined, setResetDeclined] = useState([])
  const [isResetting, setIsResetting] = useState(false)
  const [resetDone, setResetDone] = useState(false)

  // Agent Log
  const [logs, setLogs] = useState([
    {
      id: 'boot-0',
      time: '06:42:02',
      cls: 'chk',
      who: null,
      text: "Waiting for the week's labor journal."
    }
  ])

  const mainSplitRef = useRef(null)
  const stageRef = useRef(null)
  const logRef = useRef(null)
  const clockRef = useRef(2)
  const loggedSetRef = useRef(new Set([0]))
  const runIdRef = useRef(0)

  const nextStamp = useCallback(() => {
    clockRef.current += 1 + Math.floor(Math.random() * 2)
    const s = 6 * 3600 + 42 * 60 + clockRef.current
    return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60]
      .map((n) => String(n).padStart(2, '0'))
      .join(':')
  }, [])

  const appendLog = useCallback(
    (cls, text, who = null) => {
      setLogs((prev) => [
        ...prev,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          time: nextStamp(),
          cls,
          who,
          text
        }
      ])
    },
    [nextStamp]
  )

  const wait = useCallback((ms) => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return new Promise((resolve) => setTimeout(resolve, reduced ? 0 : ms))
  }, [])

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight
    }
  }, [logs])

  // Lock background page scroll while modal interface is open
  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [isOpen])

  const emitScreenLogs = useCallback(
    async (idx, activeRunId) => {
      const say = async (cls, text, who = null) => {
        if (runIdRef.current !== activeRunId) return
        appendLog(cls, text, who)
        await wait(420)
      }

      if (idx === 0) {
        await say('chk', "Waiting for the week's labor journal.")
      } else if (idx === 1) {
        await say('chk', 'Steps 5 to 8 are the ones this run takes over, with approval at each write.')
      } else if (idx === 2) {
        await say('claude', "Loading this week's Maintenance Labor Journal.", 'Claude:')
        await say('chk', `load_journal_batch → ${BATCH.length} lines, ${EMPLOYEES.length} mechanics`)
        await say(
          'claude',
          'Grouped by mechanic, the way the planner filters it. Two lines are mechanic-created WOPAs, one written in Portuguese: "belts skipping a tooth."',
          'Claude:'
        )
      } else if (idx === 3) {
        await say('chk', 'validate_batch → running hours and duplicate rules')
        for (const r of VALIDATION_RESULTS.filter((x) => x.status === 'HOLD')) {
          await say('hold', `HOLD ${r.work_order_no}: ${r.reasons.join('; ')}`)
        }
        await say('chk', `${CLEAR_LINES.length} clear, ${HELD_SET.size} held`)
        await say(
          'claude',
          'PM-1001 and PM-1007 are the same paper cutting test on the same machine, same day, two mechanics. Either the PM fired twice or it was logged twice. Holding both for the planner.',
          'Claude:'
        )
      } else if (idx === 4) {
        await say('chk', `check_pm_history → ${HISTORY_LINES} journal lines since January`)
        for (const q of QUIET) {
          await say(
            'bad',
            `QUIET asset ${q.asset} "${q.task}": every ${q.usual} days, last done ${q.last}, ${q.days_since} days ago`
          )
        }
        await say(
          'claude',
          'The belt inspection on 2000390 stopped in June, and belt repairs started in August. That is the pattern a missed reset leaves behind.',
          'Claude:'
        )
        await say(
          'claude',
          "One limit: the journal only shows finished work, so I can't tell whether these PMs were never generated or are stuck open. The open-PM tracker answers that once it's connected.",
          'Claude:'
        )
      } else if (idx === 5) {
        await say('claude', `${CLEAR_LINES.length} lines are ready for the system. Waiting for approval.`, 'Claude:')
      } else if (idx === 6) {
        await say('claude', 'Work orders exist for every cleared line. Ready to post.', 'Claude:')
      } else if (idx === 7) {
        await say(
          'claude',
          "Posted PMs need their status reset or they won't come back. Listing all of them.",
          'Claude:'
        )
      } else if (idx === 8) {
        await say('chk', 'write_report → saved for the planner and the maintenance manager')
        await say(
          'claude',
          'Run complete. Every write above was approved by a person and is recorded here.',
          'Claude:'
        )
      }
    },
    [appendLog, wait]
  )

  const currentScreen = SCREEN_CONFIG[screenIdx]
  const isGateDone =
    !currentScreen.gate ||
    (currentScreen.gate === 'create' && createDone) ||
    (currentScreen.gate === 'post' && postDone) ||
    (currentScreen.gate === 'reset' && resetDone)

  const go = useCallback(
    (nextIdx) => {
      if (nextIdx < 0 || nextIdx >= SCREEN_CONFIG.length) return
      setScreenIdx(nextIdx)
      if (stageRef.current) {
        stageRef.current.scrollTop = 0
      }
      if (mainSplitRef.current) {
        mainSplitRef.current.scrollTop = 0
      }
      if (!loggedSetRef.current.has(nextIdx)) {
        loggedSetRef.current.add(nextIdx)
        emitScreenLogs(nextIdx, runIdRef.current)
      }
    },
    [emitScreenLogs]
  )

  const handleRestart = () => {
    runIdRef.current += 1
    clockRef.current = 2
    loggedSetRef.current = new Set([0])
    setScreenIdx(0)
    setSelectedAsset('2000390')
    setCheckedCreate(new Set(CLEAR_LINES.map((l) => l.work_order_no)))
    setCreatedMap({})
    setCreateStatusMap({})
    setIsCreating(false)
    setCreateDone(false)
    setCheckedPost(new Set())
    setPostedLines([])
    setIsPosting(false)
    setPostDone(false)
    setCheckedReset(new Set())
    setResetList([])
    setResetDeclined([])
    setIsResetting(false)
    setResetDone(false)
    setLogs([
      {
        id: `restart-${Date.now()}`,
        time: '06:42:02',
        cls: 'chk',
        who: null,
        text: "Waiting for the week's labor journal."
      }
    ])
    if (stageRef.current) {
      stageRef.current.scrollTop = 0
    }
    if (mainSplitRef.current) {
      mainSplitRef.current.scrollTop = 0
    }
  }

  // Keyboard navigation (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.target.closest('input,button,[role=button],a')) return
      if (e.key === 'ArrowRight' && screenIdx < SCREEN_CONFIG.length - 1 && isGateDone) {
        go(screenIdx + 1)
      } else if (e.key === 'ArrowLeft' && screenIdx > 0) {
        go(screenIdx - 1)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose, screenIdx, isGateDone, go])

  // Gate 1: Create selected work orders
  const handleCreateWorkOrders = async () => {
    if (createDone || isCreating) return
    const activeRun = runIdRef.current
    setIsCreating(true)
    const picks = CLEAR_LINES.filter((l) => checkedCreate.has(l.work_order_no)).map(
      (l) => l.work_order_no
    )
    appendLog('claude', `Approved: ${picks.length}. Creating work orders.`, 'You:')

    let first = true
    let counter = 5000
    const nextCreated = {}

    for (const l of CLEAR_LINES) {
      if (runIdRef.current !== activeRun) return
      const wo = l.work_order_no
      if (!picks.includes(wo)) {
        setCreateStatusMap((prev) => ({ ...prev, [wo]: { text: 'Declined', cls: 'off' } }))
        continue
      }
      setCreateStatusMap((prev) => ({ ...prev, [wo]: { text: 'Sending…', cls: 'wait' } }))

      if (first) {
        first = false
        await wait(500)
        if (runIdRef.current !== activeRun) return
        setCreateStatusMap((prev) => ({
          ...prev,
          [wo]: { text: 'System busy, retrying', cls: 'err' }
        }))
        appendLog(
          'bad',
          "POST /MaintenanceWorkOrders → 503, the system didn't answer. Retry 1 of 3 in 1s"
        )
        await wait(1000)
      }

      await wait(260)
      if (runIdRef.current !== activeRun) return
      const no = `MWO-${counter++}`
      nextCreated[l.line_no] = no
      setCreateStatusMap((prev) => ({ ...prev, [wo]: { text: no, cls: 'ok' } }))
      appendLog('nav', `POST /MaintenanceWorkOrders ${wo} → 201 ${no}`)
    }

    if (runIdRef.current !== activeRun) return
    setCreatedMap(nextCreated)
    setCheckedPost(
      new Set(Object.keys(nextCreated).map((ln) => BY_LINE[Number(ln)].work_order_no))
    )
    setIsCreating(false)
    setCreateDone(true)
  }

  // Gate 2: Post selected journal lines
  const handlePostJournal = async () => {
    if (postDone || isPosting) return
    const activeRun = runIdRef.current
    setIsPosting(true)
    const createdLineNos = Object.keys(createdMap).map(Number)
    const chosen = createdLineNos.filter((n) => checkedPost.has(BY_LINE[n].work_order_no))

    appendLog('claude', `Approved posting ${chosen.length} lines.`, 'You:')
    await wait(500)
    if (runIdRef.current !== activeRun) return
    appendLog('nav', `POST /PostJournal ${chosen.length} lines → 200`)

    const nextPms = chosen
      .filter((n) => BY_LINE[n].type === 'PM')
      .map((n) => BY_LINE[n].work_order_no)

    setPostedLines(chosen)
    setCheckedReset(new Set(nextPms))
    setIsPosting(false)
    setPostDone(true)
  }

  // Gate 3: Reset selected PMs
  const handleResetPms = async () => {
    if (resetDone || isResetting) return
    const activeRun = runIdRef.current
    setIsResetting(true)
    const allPms = postedLines
      .filter((n) => BY_LINE[n].type === 'PM')
      .map((n) => BY_LINE[n].work_order_no)

    const approved = allPms.filter((k) => checkedReset.has(k))
    const declined = allPms.filter((k) => !checkedReset.has(k))

    appendLog('claude', `Approved ${approved.length}, declined ${declined.length}.`, 'You:')
    for (const w of approved) {
      await wait(200)
      if (runIdRef.current !== activeRun) return
      appendLog('nav', `PATCH /PMOrders('${w}') status → recur, 200`)
    }
    if (declined.length && runIdRef.current === activeRun) {
      appendLog('hold', `${declined.join(', ')} not reset. Added to Still open in the report.`)
    }

    setResetList(approved)
    setResetDeclined(declined)
    setIsResetting(false)
    setResetDone(true)
  }

  if (!isOpen) return null

  const hrs = BATCH.reduce((a, l) => a + l.hours, 0)
  const cost = BATCH.reduce((a, l) => a + l.labor_cost, 0)
  const countType = (t) => BATCH.filter((l) => l.type === t).length
  const activeQuiet = QUIET.find((q) => String(q.asset) === String(selectedAsset)) || QUIET[0]
  const createdLineNos = Object.keys(createdMap).map(Number)
  const postedPms = postedLines.filter((n) => BY_LINE[n].type === 'PM')
  const openItems = [
    ...VALIDATION_RESULTS.filter((r) => r.status === 'HOLD' && BY_LINE[r.line_no].type === 'PM').map(
      (r) => `${r.work_order_no}, held, not reset`
    ),
    ...resetDeclined.map((w) => `${w}, reset declined`)
  ]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Weekly maintenance journal interactive walkthrough"
      className="fixed inset-0 z-[100] bg-charcoal/85 backdrop-blur-sm flex items-center justify-center p-0 sm:p-3 md:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {/* Full-width horizontal app shell matching JSB Agent Demo Anon.html (1440px max, fixed viewport height so controls never jump) */}
      <div className="w-full max-w-[1440px] h-[100dvh] sm:h-[93dvh] bg-offwhite text-charcoal sm:border-2 sm:border-charcoal sm:shadow-[8px_8px_0px_0px_#111111] grid grid-rows-[auto_auto_minmax(0,1fr)_auto] overflow-hidden">
        {/* 1. Pinned Top Header */}
        <header className="flex flex-wrap items-center gap-3 sm:gap-4 px-4 sm:px-7 py-3 sm:py-3.5 border-b border-[#D7D2C7] bg-offwhite">
          <h2 className="font-display font-bold text-base sm:text-[19px] tracking-tight m-0">
            Weekly maintenance journal run
          </h2>
          <span className="text-[#6E6A63] text-xs sm:text-[15px] hidden md:inline">
            Anonymized client walkthrough
          </span>
          <span
            title="The journal behind this demo is simulated; no client data appears in it"
            className="hidden lg:inline-block ml-auto font-mono text-[11px] tracking-[0.06em] uppercase px-2.5 py-1 border border-dashed border-[#6E6A63] text-[#6E6A63]"
          >
            Demo data, not a live system
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close interactive walkthrough"
            className="ml-auto lg:ml-3 inline-flex items-center gap-1.5 px-3 py-1.5 border border-charcoal bg-white hover:bg-signal hover:text-offwhite font-mono text-xs font-bold uppercase transition-colors"
          >
            <span>Close</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </header>

        {/* 2. Pinned 8-Step Horizontal Process Track */}
        <nav
          aria-label="The maintenance planner's weekly process"
          className="border-b border-[#D7D2C7]/60 bg-offwhite overflow-x-auto"
        >
          <ol className="grid grid-cols-8 min-w-[740px] px-4 sm:px-7 pt-6 sm:pt-7 pb-2.5 m-0">
            {STEPS.map((stepLabel, k) => {
              const n = k + 1
              const isUpstream = n <= 4
              const isOn = currentScreen.track.includes(n)
              const isAgent = isOn && n >= 5
              const isRisk = currentScreen.risk.includes(n)

              return (
                <li
                  key={n}
                  className={`relative pt-2 pr-2.5 pb-1 border-t-[3px] font-display text-[13px] leading-tight transition-colors ${
                    isRisk
                      ? 'border-signal text-signal'
                      : isOn
                      ? 'border-charcoal text-charcoal'
                      : 'border-[#D7D2C7] text-[#6E6A63]'
                  } ${isUpstream ? 'opacity-55' : ''}`}
                >
                  {isAgent && (
                    <span className="absolute -top-5 left-0 font-mono text-[10px] tracking-[0.08em] uppercase text-signal font-bold">
                      Claude
                    </span>
                  )}
                  <b className="block font-mono text-[10px] font-normal tracking-[0.08em] uppercase mb-0.5">
                    Step {n}
                  </b>
                  {stepLabel}
                </li>
              )
            })}
          </ol>
        </nav>

        {/* 3. Main Horizontal Split (Scrollable Left Stage + Pinned Right Agent Log) */}
        <div
          ref={mainSplitRef}
          className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] min-h-0 overflow-y-auto lg:overflow-hidden"
        >
          {/* Left Stage */}
          <div
            ref={stageRef}
            tabIndex={-1}
            className="px-4 sm:px-7 py-5 sm:py-6 min-w-0 lg:overflow-y-auto focus:outline-none text-left"
          >
            {/* Screen 0: Cover */}
            {screenIdx === 0 && (
              <div className="max-w-[780px] pt-2 sm:pt-6">
                <span className="block font-mono text-[11px] tracking-[0.14em] uppercase text-signal mb-3.5 font-bold">
                  Interactive walkthrough
                </span>
                <h3 className="font-serif font-normal text-3xl sm:text-5xl lg:text-[56px] leading-[1.03] tracking-tight max-w-[17ch] mb-4">
                  The weekly maintenance journal, checked before it posts.
                </h3>
                <p className="text-[#6E6A63] text-base sm:text-[18px] leading-relaxed max-w-[62ch] mb-4">
                  At most plants a maintenance planner spends a morning every week retyping completed work into the CMMS or ERP by hand. This is that same week run by an agent instead, step by step, with a person approving every write.
                </p>
                <p className="text-[#6E6A63] text-base sm:text-[18px] leading-relaxed max-w-[62ch]">
                  Click through it yourself. The checks and the arithmetic are the real ones from a live build; the journal behind them is simulated, so no client data appears anywhere on this page.
                </p>
              </div>
            )}

            {/* Screen 1: How the journal gets into the system today */}
            {screenIdx === 1 && (
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-4xl leading-[1.08] tracking-tight max-w-[26ch] mb-2.5">
                  How the journal gets into the system today
                </h3>
                <p className="text-[#6E6A63] text-base sm:text-[17px] leading-relaxed max-w-[62ch] mb-6">
                  Every week the planner sorts the journal by mechanic, retypes each line into its own work order, posts the journal, then goes back into every PM to reset it. Two places in that routine fail without anyone noticing.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[900px]">
                  <div className="border-t-4 border-signal pt-3">
                    <h4 className="font-display font-bold text-xl tracking-tight mb-1.5">
                      Retyping, steps 5 and 6
                    </h4>
                    <p className="text-[#6E6A63] text-[15.5px] leading-relaxed m-0">
                      Each line is copied by hand. A typo like 100 hours instead of 1 posts exactly like a correct line, and the cost lands on the books.
                    </p>
                  </div>
                  <div className="border-t-4 border-signal pt-3">
                    <h4 className="font-display font-bold text-xl tracking-tight mb-1.5">
                      The reset, step 8
                    </h4>
                    <p className="text-[#6E6A63] text-[15.5px] leading-relaxed m-0">
                      Miss one status change and that PM never comes back. The system reports no error. The first sign is usually a breakdown.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Screen 2: Claude reads the journal and sorts it by mechanic */}
            {screenIdx === 2 && (
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-4xl leading-[1.08] tracking-tight max-w-[26ch] mb-2.5">
                  Claude reads the journal and sorts it by mechanic
                </h3>
                <p className="text-[#6E6A63] text-base sm:text-[17px] leading-relaxed max-w-[62ch] mb-5">
                  The same 19-column journal the planner works from. Notes written by mechanics in another language are translated underneath.
                </p>
                <div className="flex flex-wrap gap-7 mb-5">
                  <div>
                    <div className="font-display text-2xl sm:text-[28px] font-bold leading-none">
                      {BATCH.length}
                    </div>
                    <span className="block text-sm text-[#6E6A63] mt-1">lines this week</span>
                  </div>
                  <div>
                    <div className="font-display text-2xl sm:text-[28px] font-bold leading-none">
                      {countType('PM')} / {countType('WO')} / {countType('WOPA')}
                    </div>
                    <span className="block text-sm text-[#6E6A63] mt-1">PM / WO / WOPA</span>
                  </div>
                  <div>
                    <div className="font-display text-2xl sm:text-[28px] font-bold leading-none">
                      {hrs}
                    </div>
                    <span className="block text-sm text-[#6E6A63] mt-1">hours logged</span>
                  </div>
                  <div>
                    <div className="font-display text-2xl sm:text-[28px] font-bold leading-none">
                      {money(cost)}
                    </div>
                    <span className="block text-sm text-[#6E6A63] mt-1">labor at $35/hr</span>
                  </div>
                </div>
                <JournalTable showChecks={false} />
              </div>
            )}

            {/* Screen 3: Checked line by line before anything is typed into the system */}
            {screenIdx === 3 && (
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-4xl leading-[1.08] tracking-tight max-w-[26ch] mb-2.5">
                  Checked line by line before anything is typed into the system
                </h3>
                <p className="text-[#6E6A63] text-base sm:text-[17px] leading-relaxed max-w-[62ch] mb-5">
                  {CLEAR_LINES.length} lines are clear. {HELD_SET.size} are held for a person. A held line cannot reach the system until someone fixes it in the journal, and Claude cannot override that.
                </p>
                <JournalTable showChecks={true} />
                <div className="mt-5 p-4 border-l-[5px] border-[#E8A400] bg-white max-w-[70ch]">
                  <strong className="font-display font-bold text-lg sm:text-[21px] block leading-tight mb-1">
                    {money(BY_LINE[1800].labor_cost)} of labor on one lubrication job
                  </strong>
                  <span className="text-[15.5px] text-charcoal">
                    WOPA-2847 has 100 hours logged. It is almost certainly 1.00. Today it would post as is.
                  </span>
                </div>
              </div>
            )}

            {/* Screen 4: The PMs that stopped coming back */}
            {screenIdx === 4 && (
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-4xl leading-[1.08] tracking-tight max-w-[26ch] mb-2.5">
                  The PMs that stopped coming back
                </h3>
                <p className="text-[#6E6A63] text-base sm:text-[17px] leading-relaxed max-w-[62ch] mb-5">
                  Claude rebuilds how often each PM is actually done, using nothing but the journal since January.{' '}
                  {TIMELINE.length - QUIET.length} of {TIMELINE.length} are on schedule. {QUIET.length} have gone quiet. Select a red row to see what happened.
                </p>
                <TimelineSvg selectedAsset={selectedAsset} onSelectAsset={setSelectedAsset} />
                <div className="flex flex-wrap gap-5 text-sm text-[#6E6A63] mt-2.5 mx-1">
                  <span className="inline-flex items-center gap-1.5">
                    <i className="inline-block w-[9px] h-[9px] rounded-full bg-charcoal" />
                    PM completed
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <i className="inline-block w-[11px] h-[11px] rounded-full border-2 border-dashed border-signal" />
                    Expected, never logged
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <i
                      className="inline-block w-0 h-0"
                      style={{
                        borderLeft: '7px solid transparent',
                        borderRight: '7px solid transparent',
                        borderBottom: '12px solid #E8A400'
                      }}
                    />
                    Unplanned repair (WOPA)
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1000px]">
                  <div>
                    <h4 className="font-display font-bold text-xl leading-tight mb-1.5">
                      {activeQuiet.task}, asset {activeQuiet.asset}
                    </h4>
                    <p className="text-[15.5px] text-charcoal leading-relaxed mb-2.5">
                      {STORY_LINES[activeQuiet.asset]}
                    </p>
                    <p className="text-[#6E6A63] text-[15px] m-0">
                      Usually every {activeQuiet.usual} days. Last done{' '}
                      {new Date(activeQuiet.last).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        timeZone: 'UTC'
                      })}
                      . Expected again by{' '}
                      {new Date(activeQuiet.expected_by).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        timeZone: 'UTC'
                      })}
                      .
                    </p>
                  </div>
                  <div>
                    <ul className="m-0 p-0 list-none">
                      {activeQuiet.wopas.map((w) => (
                        <li key={w.no} className="py-2 border-b border-[#D7D2C7] text-[15px]">
                          <strong>{w.no}</strong>,{' '}
                          {new Date(w.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            timeZone: 'UTC'
                          })}
                          : {w.task}
                          {EN[w.task] && (
                            <small className="block text-[#6E6A63] text-[13.5px]">
                              {EN[w.task]}
                            </small>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Screen 5: Gate 1 — Approve the work orders */}
            {screenIdx === 5 && (
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-4xl leading-[1.08] tracking-tight max-w-[26ch] mb-2.5">
                  Approve the work orders
                </h3>
                <p className="text-[#6E6A63] text-base sm:text-[17px] leading-relaxed max-w-[62ch] mb-5">
                  One work order per cleared line. Untick anything you don&apos;t want created. Held lines are locked.
                </p>

                <div className="bg-white border border-charcoal max-w-[860px]">
                  <div className="px-4 py-3.5 border-b border-[#D7D2C7] flex flex-wrap items-center gap-3">
                    <strong className="font-display font-bold text-[19px]">
                      Create work orders in the system
                    </strong>
                    <span className="text-[#6E6A63] text-[15px]">Needs a yes</span>
                  </div>

                  {BATCH.map((l) => {
                    const isLocked = HELD_SET.has(l.line_no)
                    const wo = l.work_order_no
                    const st = createStatusMap[wo]

                    return (
                      <label
                        key={wo}
                        className={`grid grid-cols-[24px_1fr_auto] sm:grid-cols-[28px_98px_minmax(0,1fr)_auto] gap-x-2.5 gap-y-1 items-center px-3.5 sm:px-4 py-2.5 border-b border-[#D7D2C7] text-sm sm:text-[15px] ${
                          isLocked
                            ? 'cursor-not-allowed text-[#6E6A63]'
                            : createDone || isCreating
                            ? 'cursor-default'
                            : 'cursor-pointer hover:bg-offwhite/50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={!isLocked && checkedCreate.has(wo)}
                          disabled={isLocked || createDone || isCreating}
                          onChange={() => {
                            setCheckedCreate((prev) => {
                              const next = new Set(prev)
                              if (next.has(wo)) next.delete(wo)
                              else next.add(wo)
                              return next
                            })
                          }}
                          className="w-5 h-5 accent-[#1F6B47] row-span-2 sm:row-span-1"
                        />
                        <strong className="font-display">{wo}</strong>
                        <span className="col-start-2 col-span-2 sm:col-auto sm:truncate text-xs sm:text-[15px] text-[#6E6A63] sm:text-current order-3 sm:order-none">
                          {EN[l.task] || l.task}, asset {l.asset}, {l.hours} h
                        </span>
                        <span
                          className={`text-xs sm:text-[14px] whitespace-nowrap text-right ${
                            isLocked || st?.cls === 'off'
                              ? 'text-[#6E6A63] font-normal'
                              : st?.cls === 'ok'
                              ? 'text-[#1F6B47] font-semibold'
                              : st?.cls === 'err'
                              ? 'text-signal font-semibold'
                              : 'text-[#6E6A63] font-semibold'
                          }`}
                        >
                          {isLocked ? 'Held' : st ? st.text : ''}
                        </span>
                      </label>
                    )
                  })}

                  <div className="px-4 py-3.5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCreateWorkOrders}
                      disabled={createDone || isCreating}
                      className="px-5 py-2.5 border border-charcoal bg-signal text-offwhite font-medium text-[15px] hover:bg-charcoal transition-colors disabled:opacity-35 disabled:pointer-events-none"
                    >
                      Create selected work orders
                    </button>
                    {createDone && (
                      <span className="text-[15px] text-charcoal">
                        {Object.keys(createdMap).length} created
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Screen 6: Gate 2 — Approve posting the journal */}
            {screenIdx === 6 && (
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-4xl leading-[1.08] tracking-tight max-w-[26ch] mb-2.5">
                  Approve posting the journal
                </h3>
                <p className="text-[#6E6A63] text-base sm:text-[17px] leading-relaxed max-w-[62ch] mb-5">
                  Only lines that now have a work order can be posted. The held lines stay in the journal for the planner to fix.
                </p>

                <div className="bg-white border border-charcoal max-w-[860px]">
                  <div className="px-4 py-3.5 border-b border-[#D7D2C7] flex flex-wrap items-center gap-3">
                    <strong className="font-display font-bold text-[19px]">
                      Post {createdLineNos.length} journal lines
                    </strong>
                    <span className="text-[#6E6A63] text-[15px]">Needs a yes</span>
                  </div>

                  {createdLineNos.map((n) => {
                    const wo = BY_LINE[n].work_order_no
                    const isPosted = postedLines.includes(n)

                    return (
                      <label
                        key={wo}
                        className={`grid grid-cols-[24px_92px_minmax(0,1fr)_auto] sm:grid-cols-[28px_98px_minmax(0,1fr)_auto] gap-2 sm:gap-2.5 items-center px-3.5 sm:px-4 py-2.5 border-b border-[#D7D2C7] text-sm sm:text-[15px] ${
                          postDone || isPosting
                            ? 'cursor-default'
                            : 'cursor-pointer hover:bg-offwhite/50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checkedPost.has(wo)}
                          disabled={postDone || isPosting}
                          onChange={() => {
                            setCheckedPost((prev) => {
                              const next = new Set(prev)
                              if (next.has(wo)) next.delete(wo)
                              else next.add(wo)
                              return next
                            })
                          }}
                          className="w-5 h-5 accent-[#1F6B47]"
                        />
                        <strong className="font-display">{wo}</strong>
                        <span>→ {createdMap[n]}</span>
                        <span
                          className={`text-[14px] ${
                            isPosted
                              ? 'text-[#1F6B47] font-semibold'
                              : 'text-[#6E6A63] font-normal'
                          }`}
                        >
                          {isPosted ? 'Posted' : postDone ? 'Not posted' : ''}
                        </span>
                      </label>
                    )
                  })}

                  <div className="px-4 py-3.5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handlePostJournal}
                      disabled={postDone || isPosting || !createdLineNos.length}
                      className="px-5 py-2.5 border border-charcoal bg-signal text-offwhite font-medium text-[15px] hover:bg-charcoal transition-colors disabled:opacity-35 disabled:pointer-events-none"
                    >
                      Post selected lines
                    </button>
                    {postDone && (
                      <span className="text-[15px] text-charcoal">
                        {postedLines.length} posted
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Screen 7: Gate 3 — Approve resetting the PMs */}
            {screenIdx === 7 && (
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-4xl leading-[1.08] tracking-tight max-w-[26ch] mb-2.5">
                  Approve resetting the PMs
                </h3>
                <p className="text-[#6E6A63] text-base sm:text-[17px] leading-relaxed max-w-[62ch] mb-5">
                  This is step 8, the one that gets missed. Every completed PM is listed, so none can be skipped by accident. Try declining one to see what happens.
                </p>

                <div className="bg-white border border-charcoal max-w-[860px]">
                  <div className="px-4 py-3.5 border-b border-[#D7D2C7] flex flex-wrap items-center gap-3">
                    <strong className="font-display font-bold text-[19px]">
                      Reset {postedPms.length} PMs so they recur
                    </strong>
                    <span className="text-[#6E6A63] text-[15px]">Needs a yes</span>
                  </div>

                  {postedPms.map((n) => {
                    const wo = BY_LINE[n].work_order_no
                    const didRecur = resetList.includes(wo)

                    return (
                      <label
                        key={wo}
                        className={`grid grid-cols-[24px_1fr_auto] sm:grid-cols-[28px_98px_minmax(0,1fr)_auto] gap-x-2.5 gap-y-1 items-center px-3.5 sm:px-4 py-2.5 border-b border-[#D7D2C7] text-sm sm:text-[15px] ${
                          resetDone || isResetting
                            ? 'cursor-default'
                            : 'cursor-pointer hover:bg-offwhite/50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checkedReset.has(wo)}
                          disabled={resetDone || isResetting}
                          onChange={() => {
                            setCheckedReset((prev) => {
                              const next = new Set(prev)
                              if (next.has(wo)) next.delete(wo)
                              else next.add(wo)
                              return next
                            })
                          }}
                          className="w-5 h-5 accent-[#1F6B47] row-span-2 sm:row-span-1"
                        />
                        <strong className="font-display">{wo}</strong>
                        <span className="col-start-2 col-span-2 sm:col-auto sm:truncate text-xs sm:text-[15px] text-[#6E6A63] sm:text-current order-3 sm:order-none">
                          {BY_LINE[n].task}
                        </span>
                        <span
                          className={`text-xs sm:text-[14px] font-semibold whitespace-nowrap text-right ${
                            didRecur ? 'text-[#1F6B47]' : 'text-signal'
                          }`}
                        >
                          {didRecur ? 'Will recur' : resetDone ? 'Still open' : ''}
                        </span>
                      </label>
                    )
                  })}

                  <div className="px-4 py-3.5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleResetPms}
                      disabled={resetDone || isResetting || !postedPms.length}
                      className="px-5 py-2.5 border border-charcoal bg-signal text-offwhite font-medium text-[15px] hover:bg-charcoal transition-colors disabled:opacity-35 disabled:pointer-events-none"
                    >
                      Reset selected PMs
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Screen 8: The report the planner and maintenance manager get */}
            {screenIdx === 8 && (
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-4xl leading-[1.08] tracking-tight max-w-[26ch] mb-2.5">
                  The report the planner and the maintenance manager get
                </h3>
                <p className="text-[#6E6A63] text-base sm:text-[17px] leading-relaxed max-w-[62ch] mb-5">
                  Built from this run. The counts below change with the choices you made at each approval.
                </p>

                <article className="bg-white border border-charcoal max-w-[780px] p-6 sm:p-9 shadow-[0_1px_0_#D7D2C7] text-[15.5px]">
                  <h4 className="font-display font-bold text-2xl tracking-tight mb-0.5">
                    Labor journal run, week of September 16
                  </h4>
                  <div className="text-[#6E6A63] text-[15px] mb-5">
                    Prepared for the maintenance planner and the maintenance manager. Demo data.
                  </div>

                  <h5 className="font-mono text-xs tracking-[0.1em] uppercase mt-6 mb-2.5 pb-1.5 border-b border-charcoal font-bold">
                    Needs a decision
                  </h5>
                  <ol className="pl-5 m-0 space-y-2">
                    <li>
                      <strong>WOPA-2847, 100 hours on a lubrication job.</strong> {money(3500)} of labor if posted.{' '}
                      <span className="text-[#6E6A63]">
                        Check with mechanic 5613, likely 1.00 hours. Fix the line, then post.
                      </span>
                    </li>
                    <li>
                      <strong>PM-1001 and PM-1007, same paper cutting test on 2000143, same day.</strong>{' '}
                      <span className="text-[#6E6A63]">
                        Confirm whether the PM fired twice. PM-1001 also shows 0 hours.
                      </span>
                    </li>
                    <li>
                      <strong>Belt inspection on 2000390 stopped in June.</strong> Three belt repairs since, including this week&apos;s &ldquo;belts skipping a tooth.&rdquo;{' '}
                      <span className="text-[#6E6A63]">
                        Reactivate the Master PM and inspect the belt.
                      </span>
                    </li>
                    <li>
                      <strong>Main drive lubrication on 2000143 stopped in May.</strong> A mechanic did it this week as an unplanned WOPA.{' '}
                      <span className="text-[#6E6A63]">Reactivate the Master PM.</span>
                    </li>
                    <li>
                      <strong>Saturday inspection on 2000161 stopped in late July.</strong>{' '}
                      <span className="text-[#6E6A63]">Reactivate the Master PM.</span>
                    </li>
                  </ol>

                  <h5 className="font-mono text-xs tracking-[0.1em] uppercase mt-6 mb-2.5 pb-1.5 border-b border-charcoal font-bold">
                    Done this run
                  </h5>
                  <ul className="pl-5 m-0 space-y-1.5">
                    <li>{Object.keys(createdMap).length} work orders created in the system</li>
                    <li>{postedLines.length} journal lines posted</li>
                    <li>{resetList.length} PMs reset to recur</li>
                    {Object.keys(createdMap).length > 0 && (
                      <li>1 system outage, retried automatically, no lines lost</li>
                    )}
                  </ul>

                  <h5 className="font-mono text-xs tracking-[0.1em] uppercase mt-6 mb-2.5 pb-1.5 border-b border-charcoal font-bold">
                    Still open
                  </h5>
                  <ul className="pl-5 m-0 space-y-1.5">
                    {openItems.map((o) => (
                      <li key={o}>
                        {o}. <span className="text-[#6E6A63]">Will not recur until reset.</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            )}

            {/* Screen 9: From a walkthrough to your own journal */}
            {screenIdx === 9 && (
              <div>
                <span className="block font-mono text-[11px] tracking-[0.14em] uppercase text-signal mb-3.5 font-bold">
                  How this gets built
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-4xl leading-[1.08] tracking-tight max-w-[26ch] mb-2.5">
                  From a walkthrough to your own journal
                </h3>
                <p className="text-[#6E6A63] text-base sm:text-[17px] leading-relaxed max-w-[62ch] mb-6">
                  Nothing changes in how the department works until the agent has been checked against your planner&apos;s own results, week for week.
                </p>

                <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1000px] p-0 m-0 list-none">
                  {[
                    {
                      num: '01',
                      title: 'Floor walk',
                      body: 'On site with your planner. We confirm the journal columns, the open-PM tracker and the master PM schedule against how they are really used, not how the manual says they work.'
                    },
                    {
                      num: '02',
                      title: 'Connect to your ERP',
                      body: 'A scoped web services account on the system you already run. The agent reads. Writes happen only after a person approves them, and every one is logged.'
                    },
                    {
                      num: '03',
                      title: 'Side-by-side weeks',
                      body: 'Your planner runs the week by hand while the agent runs in parallel. The two are compared before anyone relies on it.'
                    }
                  ].map((step) => (
                    <li key={step.num} className="border-t-4 border-charcoal pt-3">
                      <span className="block font-mono font-bold text-[13px] tracking-[0.1em] text-signal mb-2.5">
                        {step.num}
                      </span>
                      <h4 className="font-display font-bold text-[21px] tracking-tight mb-1.5">
                        {step.title}
                      </h4>
                      <p className="text-[#6E6A63] text-[15.5px] leading-relaxed m-0">
                        {step.body}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 max-w-[70ch] text-[18px]">
                  <strong className="font-display font-bold text-[22px] tracking-tight block mb-1.5">
                    Built on the stack you already have
                  </strong>
                  <p className="text-charcoal/85 text-base sm:text-[18px] m-0">
                    No migration, no new platform for the floor to learn, and the code is yours.
                  </p>
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 px-6 py-3 border border-charcoal bg-signal text-offwhite font-mono text-xs font-bold uppercase hover:bg-charcoal transition-colors"
                  >
                    Book a call <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right Pinned Agent Log */}
          <aside
            ref={logRef}
            aria-live="polite"
            aria-label="Agent log"
            className="bg-charcoal text-[#E8E4DC] font-mono text-[13px] leading-[1.55] p-4 sm:p-5 overflow-y-auto max-h-[260px] lg:max-h-none min-h-0 border-t lg:border-t-0 lg:border-l border-charcoal text-left"
          >
            <div className="text-[#8A857C] font-display text-[13px] mb-3 flex justify-between">
              <span>Agent log</span>
              <span>Week of Sep 16 run</span>
            </div>

            {logs.map((entry) => {
              const clsColor =
                entry.cls === 'hold'
                  ? 'text-[#E8A400]'
                  : entry.cls === 'bad'
                  ? 'text-[#F08A7E]'
                  : entry.cls === 'nav'
                  ? 'text-[#8BC1E6]'
                  : entry.cls === 'claude'
                  ? 'text-[#E9ECEA]'
                  : 'text-[#AEB9B4]'

              return (
                <p key={entry.id} className={`m-0 mb-2 whitespace-pre-wrap break-words ${clsColor}`}>
                  <span className="text-[#8A857C] mr-2">{entry.time}</span>
                  {entry.who && <span className="text-[#8FD3A9]">{entry.who} </span>}
                  {entry.text}
                </p>
              )
            })}
          </aside>
        </div>

        {/* 4. Pinned Footer Control Bar (Never jumps between steps!) */}
        <footer className="flex items-center gap-2 sm:gap-3 px-3.5 sm:px-7 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:py-3 border-t border-charcoal bg-offwhite">
          <span className="text-[#6E6A63] text-xs sm:text-[15px] mr-auto font-mono whitespace-nowrap">
            <span className="sm:hidden">
              {screenIdx + 1}/{SCREEN_CONFIG.length}
            </span>
            <span className="hidden sm:inline">
              {screenIdx + 1} of {SCREEN_CONFIG.length}
            </span>
          </span>
          <button
            type="button"
            onClick={handleRestart}
            aria-label="Start over"
            className="inline-flex items-center justify-center gap-1.5 border border-charcoal bg-offwhite hover:bg-paper px-2.5 sm:px-5 py-2 min-h-[40px] text-xs sm:text-[15px] font-medium transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="sm:hidden">Reset</span>
            <span className="hidden sm:inline">Start over</span>
          </button>
          <button
            type="button"
            onClick={() => go(screenIdx - 1)}
            disabled={screenIdx === 0}
            className="inline-flex items-center justify-center gap-1 sm:gap-1.5 border border-charcoal bg-offwhite hover:bg-paper px-2.5 sm:px-5 py-2 min-h-[40px] text-xs sm:text-[15px] font-medium transition-colors disabled:opacity-35 disabled:pointer-events-none whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
          <button
            type="button"
            onClick={() => go(screenIdx + 1)}
            disabled={screenIdx === SCREEN_CONFIG.length - 1 || !isGateDone}
            className="inline-flex items-center justify-center gap-1 sm:gap-1.5 border border-charcoal bg-charcoal text-offwhite hover:bg-signal px-3.5 sm:px-6 py-2 min-h-[40px] text-xs sm:text-[15px] font-medium transition-colors disabled:opacity-35 disabled:pointer-events-none whitespace-nowrap"
          >
            <span>
              {screenIdx === 0 ? (
                <>
                  Start<span className="hidden sm:inline"> the run</span>
                </>
              ) : isGateDone ? (
                'Next'
              ) : (
                <>
                  Approve<span className="hidden sm:inline"> to continue</span>
                </>
              )}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </footer>
      </div>
    </div>
  )
}

export default AgentDemoModal
