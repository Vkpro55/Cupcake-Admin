/**
 * Layer: organisms > UsersTable
 * Purpose: the users table, one expanded row at a time
 * Used by: Users, UserResults
 * TODO: none
 */

import { useState } from 'react'
import { cx } from '@/utils/ClassNames'
import { UserRow } from '../UserRow/UserRow.Component'
import { styles } from './UsersTable.Styles'
import type { UsersTableProps } from './UsersTable.Types'

/**
 * The users list as a table, one UserRow per user. The caller fetches and filters; the table
 * only remembers which row is expanded.
 * @param users - rows to show, in order; an empty list renders the header alone.
 * @returns the table in its own box that scrolls sideways below 820px.
 * Gotcha: one row open at a time; opening another closes it. If the open user leaves the list,
 * nothing shows open. No empty, loading or error state yet; they come with the real data hook.
 */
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
