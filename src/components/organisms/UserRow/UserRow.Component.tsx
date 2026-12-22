import { Badge, Icon, type BadgeTone } from '@/components/atoms'
import { cx } from '@/utils/ClassNames'
import type { Gender, Plan } from '@/types'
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

const COLUMN_COUNT = 8

export function UserRow({ user, isOpen, onToggle }: UserRowProps) {
  return (
    <>
      <tr
        tabIndex={0}
        aria-expanded={isOpen}
        onClick={onToggle}
        onKeyDown={(event) => {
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

function DataCells({ user }: DataCellsProps) {
  const hasReports = user.reports > 0
  return (
    <>
      <td className={cx(styles.cell, styles.cellFirst)}>
        <div className={styles.user}>
          <StatusDot status={user.status} isDecorative={false} />
          <span className={styles.name}>
            {user.name}
            {user.isVerified ? (
              <span className={styles.verified}>
                <Icon name="verified" size="md" label="Verified" />
              </span>
            ) : null}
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
