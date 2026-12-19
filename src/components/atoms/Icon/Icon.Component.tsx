/**
 * Layer: atoms > Icon
 * Purpose: one icon by name, sized from three steps, coloured by its parent
 * Used by: Pagination, SearchBox, NavItem, RowActions, UserRow, FilterButton
 * TODO: none
 */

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
  // Left out: lucide's default, 2.
  strokeWidth?: number
}

// Our own icon: a filled circle in the parent's colour with a tick on top.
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
  // The sidebar draws its icons thinner.
  navSearch: { svg: Search, strokeWidth: 1.5 },
  navUsers: { svg: Users, strokeWidth: 1.5 },
  pause: { svg: Pause },
  play: { svg: Play },
  search: { svg: Search },
  trash: { svg: Trash },
  verified: { svg: VerifiedSvg },
} satisfies Record<IconName, IconEntry>

/**
 * One icon by name. It takes its colour from the parent's text colour (currentColor).
 * @param name - which icon; IconName lists them all.
 * @param size - sm | md | lg; defaults to md.
 * @param label - names the icon for screen readers; without it the icon is hidden from them.
 * @returns an <svg>; never null.
 * Gotcha: no className. A colour or transform of its own goes on a wrapping <span>.
 */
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
