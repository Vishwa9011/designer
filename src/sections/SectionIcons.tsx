import { Badge } from '../components/Badge'
import { IconGrid } from '../components/IconGrid'
import { MockupStrip } from '../components/MockupStrip'
import { SizeRow } from '../components/SizeRow'
import { ICON_SETS } from '../data/iconSets'

export function SectionIcons() {
  return (
    <section id="section-i" className="scroll-mt-20 border-t border-neutral-200 py-12 dark:border-neutral-800">
      <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
        Section I — Static icon sets
      </h2>
      <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
        Same 20 concepts, same neutral mockup markup — only the icon set changes.
      </p>

      <div className="mt-8 flex flex-col gap-12">
        {ICON_SETS.map((set) => (
          <div key={set.code} className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Badge>{set.code}</Badge>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">{set.name}</h3>
            </div>

            <IconGrid render={set.render} />
            <SizeRow render={set.render} />
            <MockupStrip render={set.render} />

            <p className="text-xs text-neutral-500 dark:text-neutral-400">{set.facts}</p>
            {set.note && (
              <p className="text-xs italic text-amber-700 dark:text-amber-500">Note: {set.note}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
