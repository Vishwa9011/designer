import { CONCEPTS } from '../data/concepts'
import type { IconRenderer } from '../data/iconSets'

export function IconGrid({ render }: { render: IconRenderer }) {
  return (
    <div className="grid grid-cols-5 gap-3 sm:grid-cols-10">
      {CONCEPTS.map((concept) => (
        <div
          key={concept}
          className="flex flex-col items-center gap-1.5 rounded-lg border border-neutral-200 py-3 dark:border-neutral-800"
        >
          <div className="flex h-6 w-6 items-center justify-center text-neutral-800 dark:text-neutral-200">
            {render(concept, { size: 24 })}
          </div>
          <span className="text-[10px] leading-none text-neutral-500 dark:text-neutral-400">{concept}</span>
        </div>
      ))}
    </div>
  )
}
