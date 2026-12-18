import { Pagination } from '@/components/molecules'
import { FAKE_USERS } from '../fake-users'
import { useUsersUrlState } from '../hooks/use-users-url-state'
import { StatusKey } from '../parts/status-key'
import { StatusTabs } from '../parts/status-tabs'
import { UserTools } from '../parts/user-tools'
import { UsersTable } from '../parts/users-table'

const PAGE_SIZE = 10

export function UserPage() {
  const { page, setPage } = useUsersUrlState()
  // ponytail: fake rows sliced here, ignoring filters and tabs. The users data hook replaces this:
  // the backend returns one page plus the total count, and the hook clamps a stale page, keeps
  // the old rows while loading and drops responses for a page that's no longer current.
  const totalPages = Math.ceil(FAKE_USERS.length / PAGE_SIZE)
  const current = Math.min(page, Math.max(totalPages, 1))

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
        <UsersTable users={FAKE_USERS.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)} />
      </div>

      <div className="px-4.5 py-3">
        <Pagination total={totalPages} current={current} onPageChange={setPage} />
      </div>
    </section>
  )
}
