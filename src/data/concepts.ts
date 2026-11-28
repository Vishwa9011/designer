// The 20 icon concepts shown, in the same order, across every icon set (Section I)
// and used as sidebar/button icons in each set's mockup strip.
export const CONCEPTS = [
  'home',
  'search',
  'bell',
  'settings',
  'user',
  'calendar',
  'mail',
  'trash',
  'heart',
  'download',
  'upload',
  'check',
  'close',
  'menu',
  'chevron-right',
  'plus',
  'lock',
  'star',
  'credit-card',
  'bar-chart',
] as const

export type Concept = (typeof CONCEPTS)[number]
