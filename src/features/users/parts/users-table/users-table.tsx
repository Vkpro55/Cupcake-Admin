import { useState } from 'react'
import type { User } from '../../user'
import { UserRow } from '../user-row'

const HEAD = 'border-b border-line-subtle px-3 py-2.5 font-medium'

/**
 * The users list as a table, one UserRow per user. The caller fetches and filters; the table
 * only remembers which row is expanded.
 * @param users - rows to show, in order; an empty list renders the header alone.
 * @returns the table in its own box that scrolls sideways below 820px.
 * Gotcha: one row open at a time; opening another closes it. If the open user leaves the list,
 * nothing shows open. No empty, loading or error state yet; they come with the real data hook.
 */
export function UsersTable({ users }: { users: User[] }) {
  const [openId, setOpenId] = useState<string | null>(null)
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-205 border-collapse text-sm">
        <thead>
          <tr className="text-left text-2xs tracking-wider text-fg-muted uppercase">
            <th scope="col" className={`${HEAD} pl-4.5`}>
              User
            </th>
            <th scope="col" className={HEAD}>
              Age · Gender
            </th>
            <th scope="col" className={HEAD}>
              City
            </th>
            <th scope="col" className={HEAD}>
              Plan
            </th>
            <th scope="col" className={`${HEAD} text-right`}>
              Matches
            </th>
            <th scope="col" className={`${HEAD} text-right`}>
              Reports
            </th>
            <th scope="col" className={HEAD}>
              Joined
            </th>
            <th scope="col" className={`${HEAD} pr-4.5`}>
              <span className="sr-only">Actions</span>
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
