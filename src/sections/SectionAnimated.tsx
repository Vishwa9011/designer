import { Check, Menu as LucideMenu, Pause, Play, Plus, X } from 'lucide'
import type { IconInput } from 'morphicons'
import { MorphIcon } from 'morphicons/react'
import { useState } from 'react'
import { ArrowRightIcon } from '../animated/arrow-right'
import { BellIcon } from '../animated/bell'
import { CheckIcon } from '../animated/check'
import { DownloadIcon } from '../animated/download'
import { HeartIcon } from '../animated/heart'
import { MenuIcon } from '../animated/menu'
import { SearchIcon } from '../animated/search'
import { SettingsIcon } from '../animated/settings'
import { Badge } from '../components/Badge'

const A1_ICONS = [
  { name: 'bell', Comp: BellIcon },
  { name: 'settings', Comp: SettingsIcon },
  { name: 'heart', Comp: HeartIcon },
  { name: 'search', Comp: SearchIcon },
  { name: 'download', Comp: DownloadIcon },
  { name: 'check', Comp: CheckIcon },
  { name: 'menu', Comp: MenuIcon },
  { name: 'arrow-right', Comp: ArrowRightIcon },
]

function MorphToggle({
  label,
  from,
  to,
}: {
  label: string
  from: IconInput
  to: IconInput
}) {
  const [on, setOn] = useState(false)
  return (
    <button
      type="button"
      onClick={() => setOn((v) => !v)}
      className="flex flex-col items-center gap-2 rounded-lg border border-neutral-200 px-6 py-4 text-neutral-800 dark:border-neutral-800 dark:text-neutral-200"
    >
      <MorphIcon icon={on ? to : from} size={28} spring="snappy" reducedMotion="user" />
      <span className="text-xs text-neutral-500 dark:text-neutral-400">{label} (click)</span>
    </button>
  )
}

export function SectionAnimated() {
  return (
    <section id="section-a" className="scroll-mt-20 border-t border-neutral-200 py-12 dark:border-neutral-800">
      <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">Section A — Animated icons</h2>
      <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">Hover A1 icons; click A2 icons to morph.</p>

      <div className="mt-8 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Badge>A1</Badge>
          <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">lucide-animated</h3>
        </div>

        <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
          {A1_ICONS.map(({ name, Comp }) => (
            <div
              key={name}
              className="flex flex-col items-center gap-1.5 rounded-lg border border-neutral-200 py-3 text-neutral-800 dark:border-neutral-800 dark:text-neutral-200"
            >
              <Comp size={28} />
              <span className="text-[10px] leading-none text-neutral-500 dark:text-neutral-400">{name}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-neutral-200 p-2 dark:border-neutral-800">
          {A1_ICONS.map(({ name, Comp }) => (
            <div
              key={name}
              className="flex flex-col items-center gap-1 rounded-md px-3 py-2 text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              <Comp size={22} />
              <span className="text-[10px] capitalize">{name}</span>
            </div>
          ))}
        </div>

        <p className="text-xs text-neutral-500 dark:text-neutral-400">MIT · no credit line · needs `motion`</p>
      </div>

      <div className="mt-10 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Badge>A2</Badge>
          <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">Morphicons</h3>
        </div>

        <div className="flex flex-wrap gap-4">
          <MorphToggle label="menu ↔ close" from={LucideMenu} to={X} />
          <MorphToggle label="play ↔ pause" from={Play} to={Pause} />
          <MorphToggle label="plus ↔ check" from={Plus} to={Check} />
        </div>

        <p className="text-xs text-neutral-500 dark:text-neutral-400">MIT · 6.5KB · morphs icons from Lucide etc.</p>
      </div>
    </section>
  )
}
