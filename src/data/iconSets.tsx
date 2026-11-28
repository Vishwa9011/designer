import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import {
  AddIcon,
  BellIcon as HugeBellIcon,
  Calendar01Icon,
  CancelIcon,
  Chart01Icon,
  ChevronRightIcon as HugeChevronRightIcon,
  CreditCardIcon as HugeCreditCardIcon,
  DownloadIcon as HugeDownloadIcon,
  HeartIcon as HugeHeartIcon,
  Home01Icon,
  LockIcon as HugeLockIcon,
  Mail01Icon,
  MenuIcon as HugeMenuIcon,
  SearchIcon as HugeSearchIcon,
  SettingsIcon as HugeSettingsIcon,
  StarIcon as HugeStarIcon,
  Tick02Icon,
  TrashIcon as HugeTrashIcon,
  UploadIcon as HugeUploadIcon,
  UserIcon as HugeUserIcon,
} from '@hugeicons/core-free-icons'
import * as KeylineStroke from '@keyline-icons/react'
import * as KeylineDuotone from '@keyline-icons/react/duotone'
import * as KeylineFill from '@keyline-icons/react/fill'
import {
  BarChart3,
  Bell,
  Calendar,
  Check,
  ChevronRight,
  CreditCard,
  Download,
  Heart,
  Home,
  Lock,
  Mail,
  Menu,
  Plus,
  Search,
  Settings,
  Star,
  Trash,
  Upload,
  User,
  X,
} from 'lucide-react'
import type { ComponentType, ReactNode } from 'react'
import type { Concept } from './concepts'

export type IconRenderer = (concept: Concept, props: { size: number; className?: string }) => ReactNode

export interface IconSetDef {
  code: string
  name: string
  facts: string
  note?: string
  render: IconRenderer
}

// --- I1 Lucide -------------------------------------------------------------
const lucideMap: Record<Concept, ComponentType<{ size?: number; className?: string }>> = {
  home: Home,
  search: Search,
  bell: Bell,
  settings: Settings,
  user: User,
  calendar: Calendar,
  mail: Mail,
  trash: Trash,
  heart: Heart,
  download: Download,
  upload: Upload,
  check: Check,
  close: X,
  menu: Menu,
  'chevron-right': ChevronRight,
  plus: Plus,
  lock: Lock,
  star: Star,
  'credit-card': CreditCard,
  'bar-chart': BarChart3,
}

// --- I2 Hugeicons free -------------------------------------------------------
// bar-chart has no plain "ChartBarIcon" export in the free set; Chart01Icon is the closest match.
const hugeMap: Record<Concept, IconSvgElement> = {
  home: Home01Icon,
  search: HugeSearchIcon,
  bell: HugeBellIcon,
  settings: HugeSettingsIcon,
  user: HugeUserIcon,
  calendar: Calendar01Icon,
  mail: Mail01Icon,
  trash: HugeTrashIcon,
  heart: HugeHeartIcon,
  download: HugeDownloadIcon,
  upload: HugeUploadIcon,
  check: Tick02Icon,
  close: CancelIcon,
  menu: HugeMenuIcon,
  'chevron-right': HugeChevronRightIcon,
  plus: AddIcon,
  lock: HugeLockIcon,
  star: HugeStarIcon,
  'credit-card': HugeCreditCardIcon,
  'bar-chart': Chart01Icon,
}

// --- I3/I4/I5 Keyline --------------------------------------------------------
// "trash" has no dedicated icon in Keyline's 1,178-icon set; "Bin" is the closest match.
type KeylineModule = Record<string, ComponentType<{ size?: number; className?: string }>>
const keylineConceptMap: Record<Concept, string> = {
  home: 'Home',
  search: 'Search',
  bell: 'Bell',
  settings: 'Settings',
  user: 'User',
  calendar: 'Calendar',
  mail: 'Mail',
  trash: 'Bin',
  heart: 'Heart',
  download: 'Download',
  upload: 'Upload',
  check: 'Check',
  close: 'X',
  menu: 'Menu',
  'chevron-right': 'ChevronRight',
  plus: 'Plus',
  lock: 'Lock',
  star: 'Star',
  'credit-card': 'CreditCard',
  'bar-chart': 'BarChart',
}

function makeKeylineRenderer(mod: KeylineModule): IconRenderer {
  return (concept, { size, className }) => {
    const Comp = mod[keylineConceptMap[concept]]
    return <Comp size={size} className={className} />
  }
}

export const ICON_SETS: IconSetDef[] = [
  {
    code: 'I1',
    name: 'Lucide',
    facts: 'License: MIT · Free · No credit line · npm: lucide-react · ~1,600+ icons',
    render: (concept, { size, className }) => {
      const Comp = lucideMap[concept]
      return <Comp size={size} className={className} />
    },
  },
  {
    code: 'I2',
    name: 'Hugeicons (free)',
    facts:
      'License: MIT · Free · No credit line · npm: @hugeicons/react + @hugeicons/core-free-icons · 6,000+ icons (Stroke-Rounded only)',
    note: 'bar-chart substituted with Chart01Icon (no plain bar-chart icon in the free set)',
    render: (concept, { size, className }) => (
      <HugeiconsIcon icon={hugeMap[concept]} size={size} className={className} color="currentColor" />
    ),
  },
  {
    code: 'I2b',
    name: 'Hugeicons (free) — strokeWidth 1.75',
    facts: 'Same as I2, with strokeWidth={1.75} (default is 1.5)',
    render: (concept, { size, className }) => (
      <HugeiconsIcon icon={hugeMap[concept]} size={size} strokeWidth={1.75} className={className} color="currentColor" />
    ),
  },
  {
    code: 'I2c',
    name: 'Hugeicons (free) — strokeWidth 2 (same as Lucide)',
    facts: 'Same as I2, with strokeWidth={2} — matches Lucide\'s default line weight',
    render: (concept, { size, className }) => (
      <HugeiconsIcon icon={hugeMap[concept]} size={size} strokeWidth={2} className={className} color="currentColor" />
    ),
  },
  {
    code: 'I3',
    name: 'Keyline — stroke',
    facts: 'License: MIT · Free · No credit line · npm: @keyline-icons/react · 1,178 icons',
    note: 'trash substituted with Bin (no dedicated trash icon)',
    render: makeKeylineRenderer(KeylineStroke as unknown as KeylineModule),
  },
  {
    code: 'I4',
    name: 'Keyline — duotone',
    facts: 'License: MIT · Free · No credit line · npm: @keyline-icons/react/duotone · 1,178 icons',
    note: 'trash substituted with Bin (no dedicated trash icon)',
    render: makeKeylineRenderer(KeylineDuotone as unknown as KeylineModule),
  },
  {
    code: 'I5',
    name: 'Keyline — fill',
    facts: 'License: MIT · Free · No credit line · npm: @keyline-icons/react/fill · 1,178 icons',
    note: 'trash substituted with Bin (no dedicated trash icon)',
    render: makeKeylineRenderer(KeylineFill as unknown as KeylineModule),
  },
]
