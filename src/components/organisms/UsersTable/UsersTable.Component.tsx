import { useState } from 'react'
import { cx } from '@/utils/ClassNames'
import { UserRow } from '../UserRow/UserRow.Component'
import { styles } from './UsersTable.Styles'
import type { UsersTableProps } from './UsersTable.Types'

export function UsersTable({ users }: UsersTableProps) {
  const [openId, setOpenId] = useState<string | null>(null)
  return (
    <div className={styles.root}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.headRow}>
            <th scope="col" className={cx(styles.head, styles.headFirst)}>
              User
            </th>
            <th scope="col" className={styles.head}>
              Age · Gender
            </th>
            <th scope="col" className={styles.head}>
              City
            </th>
            <th scope="col" className={styles.head}>
              Plan
            </th>
            <th scope="col" className={cx(styles.head, styles.headNumber)}>
              Matches
            </th>
            <th scope="col" className={cx(styles.head, styles.headNumber)}>
              Reports
            </th>
            <th scope="col" className={styles.head}>
              Joined
            </th>
            <th scope="col" className={cx(styles.head, styles.headLast)}>
              <span className={styles.srOnly}>Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <UserRow
              key={user.id}
              user={user}
              isOpen={user.id === openId}
              onToggle={() => {
                setOpenId((current) => (current === user.id ? null : user.id))
              }}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
