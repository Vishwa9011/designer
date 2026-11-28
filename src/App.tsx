import { StickyNav } from './components/StickyNav'
import { SectionAnimated } from './sections/SectionAnimated'
import { SectionFonts } from './sections/SectionFonts'
import { SectionIcons } from './sections/SectionIcons'

function App() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-neutral-900 dark:bg-[#0a0a0a] dark:text-neutral-100">
      <StickyNav />

      <div className="mx-auto max-w-[1200px] px-6">
        <header className="py-10">
          <h1 className="text-2xl font-bold">Design picker — icons, motion, fonts</h1>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Pick one code per section.
          </p>
        </header>

        <SectionIcons />
        <SectionAnimated />
        <SectionFonts />

        <footer className="border-t border-neutral-200 py-8 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
          Not shown: Flaticon free, Lordicon free, useAnimations — they need a credit line on the site.
        </footer>
      </div>
    </div>
  )
}

export default App
