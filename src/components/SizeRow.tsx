import type { Concept } from '../data/concepts'
import type { IconRenderer } from '../data/iconSets'

const SIZES = [16, 20, 24, 32] as const
const SAMPLE_CONCEPTS: Concept[] = ['home', 'bell', 'star']

export function SizeRow({ render }: { render: IconRenderer }) {
  return (
    <div className="flex flex-wrap items-end gap-6">
      {SAMPLE_CONCEPTS.map((concept) => (
        <div key={concept} className="flex items-end gap-3">
          {SIZES.map((size) => (
            <div key={size} className="flex flex-col items-center gap-1">
              <div
                className="flex items-center justify-center text-neutral-800 dark:text-neutral-200"
                style={{ width: 32, height: 32 }}
              >
                {render(concept, { size })}
              </div>
              <span className="text-[10px] text-neutral-500 dark:text-neutral-400">{size}px</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
