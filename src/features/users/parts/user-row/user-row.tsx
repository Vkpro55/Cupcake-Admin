import { Badge, type BadgeTone } from '@/components/molecules'
import type { Gender, Plan } from '../../filters'
import type { User } from '../../user'
import { countFormat, dateFormat } from '../../user-format'
import { RowActions } from '../row-actions'
import { StatusDot } from '../status-dot'
import { UserDetails } from '../user-details'

const GENDER_SHORT: Record<Gender, string> = { Female: 'F', Male: 'M', 'Non-binary': 'NB' }

const PLAN_TONE: Record<Plan, BadgeTone> = {
  Free: 'neutral',
  Plus: 'violet',
  Gold: 'orange',
}

const CELL = 'border-b border-line-subtle px-3 py-2.5 whitespace-nowrap'
// The details row spans every column of the data row: 7 data cells + actions.
const COLUMN_COUNT = 8

function VerifiedIcon() {
  return (
    <svg viewBox="0 0 14 14" role="img" aria-label="Verified" className="size-3.5 shrink-0">
      <circle cx="7" cy="7" r="7" className="fill-primary" />
      <path
        d="M4.3 7.2l1.8 1.8 3.6-3.7"
        fill="none"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary-fg"
      />
    </svg>
  )
}

interface UserRowProps {
  user: User
  isOpen: boolean
  onToggle: () => void
}

/**
 * One user in the users table: the data row, plus a details row under it while open.
 * @param user - the row's data; renders whatever it gets, no checks.
 * @param isOpen - shows the details row; the table decides, so only one row is open at a time.
 * @param onToggle - called on a click anywhere on the row, or Enter / Space while the row has focus.
 * @returns one or two <tr>s; must sit inside a <tbody>.
 * Gotcha: the whole row is the click target, so buttons inside it must stop their clicks
 * (RowActions does). Screen readers don't announce aria-expanded on a plain table row.
 */
export function UserRow({ user, isOpen, onToggle }: UserRowProps) {
  return (
    <>
      <tr
        tabIndex={0}
        aria-expanded={isOpen}
        onClick={onToggle}
        onKeyDown={(event) => {
          // Only the row's own keys: Enter on a button inside must not toggle the row too.
          if (event.target !== event.currentTarget) return
          if (event.key !== 'Enter' && event.key !== ' ') return
          event.preventDefault()
          onToggle()
        }}
        className="cursor-pointer text-fg-secondary hover:bg-surface-subtle focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus"
      >
        <DataCells user={user} />
      </tr>
      {isOpen ? (
        <tr className="bg-accent-faint">
          <td colSpan={COLUMN_COUNT} className="border-b border-line-subtle px-4.5 pb-4">
            <UserDetails user={user} />
          </td>
        </tr>
      ) : null}
    </>
  )
}

// The data row's 8 cells, split out of UserRow only to keep each function short.
function DataCells({ user }: { user: User }) {
  const hasReports = user.reports > 0
  return (
    <>
      <td className={`${CELL} pl-4.5`}>
        <div className="flex items-center gap-2.5">
          <StatusDot status={user.status} isDecorative={false} />
          <span className="flex items-center gap-1.25 font-medium text-fg">
            {user.name}
            {user.isVerified ? <VerifiedIcon /> : null}
          </span>
        </div>
      </td>
      <td className={`${CELL} tabular`}>
        {user.age} · {GENDER_SHORT[user.gender]}
      </td>
      <td className={CELL}>{user.city}</td>
      <td className={CELL}>
        <Badge tone={PLAN_TONE[user.plan]} size="md">
          {user.plan}
        </Badge>
      </td>
      <td className={`${CELL} tabular text-right text-fg`}>{countFormat.format(user.matches)}</td>
      <td
        className={`${CELL} tabular text-right ${hasReports ? 'font-semibold text-warning-fg' : 'text-fg-muted'}`}
      >
        {hasReports ? countFormat.format(user.reports) : '—'}
      </td>
      <td className={`${CELL} tabular`}>{dateFormat.format(new Date(user.joinedOn))}</td>
      <td className="border-b border-line-subtle pr-4.5 text-right whitespace-nowrap">
        <RowActions user={user} />
      </td>
    </>
  )
}
