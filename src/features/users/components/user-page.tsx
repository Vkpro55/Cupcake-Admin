import { FAKE_USERS } from '../fake-users'
import { Pagination } from './pagination'
import { StatusKey } from './status-key'
import { StatusTabs } from './status-tabs'
import { UserTools } from './user-tools'
import { UsersTable } from './users-table'

export function UserPage() {
  return (
    <section
      aria-label="Users list"
      className="flex flex-col rounded-md border border-line bg-surface"
    >
      <div className="flex flex-col gap-3 border-b border-line-subtle px-4.5 py-3.5">
        <StatusTabs />
        <UserTools />
      </div>

      <StatusKey />

      <div className="overflow-x-auto">
        {/* ponytail: fake rows, ignores filters and tabs; swap for the users data hook once the API exists. */}
        <UsersTable users={FAKE_USERS} />
      </div>

      <Pagination />
    </section>
  )
}
