import { cx } from '@/utils/ClassNames'
import { USER_STATUSES } from '@/utils/UserStatus'
import { countFormat, dateFormat } from '@/utils/Format'
import { styles } from './UserDetails.Styles'
import type { FieldProps, TileProps, UserDetailsProps } from './UserDetails.Types'

function Field({ label, children }: FieldProps) {
  return (
    <div className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      <span className={styles.fieldValue}>{children}</span>
    </div>
  )
}

function Tile({ label, value, note, isWarning }: TileProps) {
  return (
    <div className={styles.tile}>
      <span className={styles.tileLabel}>
        {isWarning ? <span className={styles.warningDot} /> : null}
        {label}
      </span>
      <span className={cx(styles.value, isWarning ? styles.valueWarning : styles.valueNormal)}>
        {value}
      </span>
      <span className={cx(styles.note, isWarning ? styles.noteWarning : styles.noteNormal)}>
        {note}
      </span>
    </div>
  )
}

export function UserDetails({ user }: UserDetailsProps) {
  const hasReports = user.reports > 0
  return (
    <div role="region" aria-label={`Details for ${user.name}`} tabIndex={0} className={styles.root}>
      <div className={styles.tiles}>
        <Tile
          label="Total matches"
          value={countFormat.format(user.matches)}
          note="Since joining"
          isWarning={false}
        />
        <Tile
          label="Reports"
          value={countFormat.format(user.reports)}
          note={hasReports ? 'Needs review' : 'None so far'}
          isWarning={hasReports}
        />
      </div>
      <div className={styles.sections}>
        <div className={styles.profile}>
          <div className={styles.sectionTitle}>Profile</div>
          <Field label="User ID">{user.id}</Field>
          <Field label="Age · gender">
            {user.age} · {user.gender}
          </Field>
          <Field label="City">{user.city}</Field>
        </div>
        <div className={styles.account}>
          <div className={styles.sectionTitle}>Account</div>
          <Field label="Status">{USER_STATUSES[user.status].label}</Field>
          <Field label="Joined">{dateFormat.format(new Date(user.joinedOn))}</Field>
          <Field label="Plan">{user.plan}</Field>
          <Field label="Verification">{user.isVerified ? 'Verified' : 'Not verified'}</Field>
        </div>
      </div>
    </div>
  )
}
