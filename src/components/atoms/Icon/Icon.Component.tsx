import type { ComponentType, SVGProps } from 'react'
import {
  Ban,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Ellipsis,
  Pause,
  Play,
  Search,
  Trash,
  Users,
} from 'lucide-react'
import { cx } from '@/utils/ClassNames'
import { styles } from './Icon.Styles'
import type { IconName, IconProps } from './Icon.Types'

type SvgProps = Pick<
  SVGProps<SVGSVGElement>,
  'className' | 'strokeWidth' | 'role' | 'aria-label' | 'aria-hidden' | 'focusable'
>

interface IconEntry {
  svg: ComponentType<SvgProps>
  strokeWidth?: number
}

function VerifiedSvg(props: SvgProps) {
  return (
    <svg viewBox="0 0 14 14" {...props}>
      <circle cx="7" cy="7" r="7" fill="currentColor" />
      <path
        d="M4.3 7.2l1.8 1.8 3.6-3.7"
        fill="none"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={styles.verifiedTick}
      />
    </svg>
  )
}

const ICONS = {
  ban: { svg: Ban },
  check: { svg: Check },
  chevronDown: { svg: ChevronDown },
  chevronLeft: { svg: ChevronLeft },
  chevronRight: { svg: ChevronRight },
  ellipsis: { svg: Ellipsis },
  navSearch: { svg: Search, strokeWidth: 1.5 },
  navUsers: { svg: Users, strokeWidth: 1.5 },
  pause: { svg: Pause },
  play: { svg: Play },
  search: { svg: Search },
  trash: { svg: Trash },
  verified: { svg: VerifiedSvg },
} satisfies Record<IconName, IconEntry>

export function Icon({ name, size = 'md', label }: IconProps) {
  const { svg: Svg, strokeWidth }: IconEntry = ICONS[name]
  return (
    <Svg
      className={cx(styles.root, styles.size[size])}
      strokeWidth={strokeWidth}
      role={label === undefined ? undefined : 'img'}
      aria-label={label}
      aria-hidden={label === undefined ? true : undefined}
      focusable="false"
    />
  )
}
