import { ThemeToggle } from './ThemeToggle'

const LINKS = [
  { href: '#section-i', label: 'I — Icons' },
  { href: '#section-a', label: 'A — Animated' },
  { href: '#section-f', label: 'F — Fonts' },
]

export function StickyNav() {
  return (
    <div className="sticky top-0 z-10 border-b border-neutral-200 bg-[#fafafa]/90 backdrop-blur dark:border-neutral-800 dark:bg-[#0a0a0a]/90">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-3">
        <nav className="flex gap-4">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </div>
  )
}
