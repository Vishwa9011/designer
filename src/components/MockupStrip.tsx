import type { Concept } from '../data/concepts'
import type { IconRenderer } from '../data/iconSets'

const NAV_ITEMS: { concept: Concept; label: string }[] = [
  { concept: 'home', label: 'Home' },
  { concept: 'calendar', label: 'Bookings' },
  { concept: 'user', label: 'Patients' },
  { concept: 'mail', label: 'Messages' },
  { concept: 'bar-chart', label: 'Reports' },
  { concept: 'settings', label: 'Settings' },
]

// The same neutral mockup markup is reused for every icon set — only the icons (via `render`) differ.
export function MockupStrip({ render }: { render: IconRenderer }) {
  return (
    <div className="flex flex-col gap-3 overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800 sm:flex-row">
      <nav className="flex w-full shrink-0 flex-col gap-0.5 bg-neutral-50 p-2 dark:bg-neutral-900 sm:w-40">
        {NAV_ITEMS.map((item, i) => (
          <div
            key={item.concept}
            className={
              'flex items-center gap-2 rounded-md px-2 py-1.5 text-sm ' +
              (i === 0
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                : 'text-neutral-600 dark:text-neutral-400')
            }
          >
            <span className="flex h-4 w-4 items-center justify-center">{render(item.concept, { size: 16 })}</span>
            {item.label}
          </div>
        ))}
      </nav>
      <div className="flex flex-1 flex-wrap items-center gap-2 p-4">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-md bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white dark:bg-white dark:text-neutral-900"
        >
          <span className="flex h-4 w-4 items-center justify-center">{render('download', { size: 16 })}</span>
          Export
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-700 dark:border-neutral-700 dark:text-neutral-300"
        >
          <span className="flex h-4 w-4 items-center justify-center">{render('upload', { size: 16 })}</span>
          Import
        </button>
        <button
          type="button"
          aria-label="Add"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-300 text-neutral-700 dark:border-neutral-700 dark:text-neutral-300"
        >
          {render('plus', { size: 16 })}
        </button>
      </div>
    </div>
  )
}
