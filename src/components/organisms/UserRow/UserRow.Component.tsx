/**
 * Layer: organisms > UserRow
 * Purpose: one user's data row, plus its details row while open
 * Used by: UsersTable
 * TODO: verified badge is a pasted SVG (code.followups.md)
 */

import { Badge, type BadgeTone } from '@/components/atoms'
import { cx } from '@/utils/ClassNames'
import type { Gender, Plan } from '@/utils/UserFilters'
import { countFormat, dateFormat } from '@/utils/Format'
import { RowActions } from '../RowActions/RowActions.Component'
import { StatusDot } from '../StatusDot/StatusDot.Component'
import { UserDetails } from '../UserDetails/UserDetails.Component'
import { styles } from './UserRow.Styles'
import type { DataCellsProps, UserRowProps } from './UserRow.Types'

const GENDER_SHORT: Record<Gender, string> = { Female: 'F', Male: 'M', 'Non-binary': 'NB' }

const PLAN_TONE: Record<Plan, BadgeTone> = {
  Free: 'neutral',
  Plus: 'violet',
  Gold: 'orange',
}

// The details row spans every column of the data row: 7 data cells + actions.
const COLUMN_COUNT = 8

function VerifiedIcon() {
  return (
    <svg viewBox="0 0 14 14" role="img" aria-label="Verified" className={styles.verifiedIcon}>
      <circle cx="7" cy="7" r="7" className={styles.verifiedCircle} />
      <path
        d="M4.3 7.2l1.8 1.8 3.6-3.7"
        fill="none"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={styles.verifiedCheck}
      />
    </svg>
  )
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
        className={styles.row}
      >
        <DataCells user={user} />
      </tr>
      {isOpen ? (
        <tr className={styles.detailsRow}>
          <td colSpan={COLUMN_COUNT} className={styles.detailsCell}>
            <UserDetails user={user} />
          </td>
        </tr>
      ) : null}
    </>
  )
}

// The data row's 8 cells, split out of UserRow only to keep each function short.
function DataCells({ user }: DataCellsProps) {
  const hasReports = user.reports > 0
  return (
    <>
      <td className={cx(styles.cell, styles.cellFirst)}>
        <div className={styles.user}>
          <StatusDot status={user.status} isDecorative={false} />
          <span className={styles.name}>
            {user.name}
            {user.isVerified ? <VerifiedIcon /> : null}
          </span>
        </div>
      </td>
      <td className={cx(styles.cell, styles.tabular)}>
        {user.age} · {GENDER_SHORT[user.gender]}
      </td>
      <td className={styles.cell}>{user.city}</td>
      <td className={styles.cell}>
        <Badge tone={PLAN_TONE[user.plan]} size="md">
          {user.plan}
        </Badge>
      </td>
      <td className={cx(styles.cell, styles.number, styles.matches)}>
        {countFormat.format(user.matches)}
      </td>
      <td
        className={cx(styles.cell, styles.number, hasReports ? styles.reports : styles.noReports)}
      >
        {hasReports ? countFormat.format(user.reports) : '—'}
      </td>
      <td className={cx(styles.cell, styles.tabular)}>
        {dateFormat.format(new Date(user.joinedOn))}
      </td>
      <td className={styles.actionsCell}>
        <RowActions user={user} />
      </td>
    </>
  )
}
