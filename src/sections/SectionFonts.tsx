import { Badge } from '../components/Badge'

interface FontPair {
  code: string
  name: string
  headingFamily: string
  bodyFamily: string
  monoFamily?: string
  facts: string
}

const FONT_PAIRS: FontPair[] = [
  {
    code: 'F1',
    name: "Inter / Inter — today's default — baseline",
    headingFamily: 'Inter, sans-serif',
    bodyFamily: 'Inter, sans-serif',
    facts: 'License: OFL (Google Fonts) · free for commercial use',
  },
  {
    code: 'F2',
    name: 'Geist headings + Geist body + Geist Mono',
    headingFamily: 'Geist, sans-serif',
    bodyFamily: 'Geist, sans-serif',
    monoFamily: '"Geist Mono", monospace',
    facts: 'License: OFL (Google Fonts) · free for commercial use',
  },
  {
    code: 'F3',
    name: 'Switzer / Switzer (Fontshare)',
    headingFamily: 'Switzer, sans-serif',
    bodyFamily: 'Switzer, sans-serif',
    facts: 'License: ITF Free Font License (Fontshare) · free commercial use',
  },
  {
    code: 'F4',
    name: 'Clash Display headings + Satoshi body (Fontshare)',
    headingFamily: '"Clash Display", sans-serif',
    bodyFamily: 'Satoshi, sans-serif',
    facts: 'License: ITF Free Font License (Fontshare) · free commercial use',
  },
  {
    code: 'F5',
    name: 'Instrument Serif headings + Geist body',
    headingFamily: '"Instrument Serif", serif',
    bodyFamily: 'Geist, sans-serif',
    facts: 'License: OFL (Google Fonts) · free for commercial use',
  },
  {
    code: 'F6',
    name: 'Bricolage Grotesque headings + Geist body',
    headingFamily: '"Bricolage Grotesque", sans-serif',
    bodyFamily: 'Geist, sans-serif',
    facts: 'License: OFL (Google Fonts) · free for commercial use',
  },
]

function FontSample({ pair }: { pair: FontPair }) {
  return (
    <div className="rounded-lg border border-neutral-200 p-6 dark:border-neutral-800">
      <div className="mb-3 flex items-center gap-2">
        <Badge>{pair.code}</Badge>
        <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">{pair.name}</span>
      </div>

      <p
        className="text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400"
        style={{ fontFamily: pair.bodyFamily }}
      >
        Clinic operations
      </p>
      <h3
        className="mt-2 text-3xl font-semibold text-neutral-900 dark:text-neutral-100"
        style={{ fontFamily: pair.headingFamily }}
      >
        Clinic bookings that run themselves
      </h3>
      <p className="mt-3 max-w-prose text-sm text-neutral-600 dark:text-neutral-400" style={{ fontFamily: pair.bodyFamily }}>
        Patients book, reschedule and get reminders without a call to the front desk. Your team spends the freed-up
        time on the visits that need a human.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded-md bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white dark:bg-white dark:text-neutral-900"
          style={{ fontFamily: pair.bodyFamily }}
        >
          Book a demo
        </button>
        <button
          type="button"
          className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-700 dark:border-neutral-700 dark:text-neutral-300"
          style={{ fontFamily: pair.bodyFamily }}
        >
          See pricing
        </button>
      </div>

      <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400" style={{ fontFamily: pair.bodyFamily }}>
        1,284 bookings · 98.2% on time
      </p>

      {pair.monoFamily && (
        <code
          className="mt-2 block text-xs text-neutral-500 dark:text-neutral-400"
          style={{ fontFamily: pair.monoFamily }}
        >
          POST /api/bookings 201 Created
        </code>
      )}

      <p className="mt-4 text-xs text-neutral-500 dark:text-neutral-400">{pair.facts}</p>
    </div>
  )
}

export function SectionFonts() {
  return (
    <section id="section-f" className="scroll-mt-20 border-t border-neutral-200 py-12 dark:border-neutral-800">
      <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">Section F — Font pairs</h2>
      <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">Same sample copy, six pairings.</p>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {FONT_PAIRS.map((pair) => (
          <FontSample key={pair.code} pair={pair} />
        ))}
      </div>
    </section>
  )
}
