import { Pagination } from '@/components/molecules'
import { Panel } from '@/components/templates'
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
    <Panel
      aria-label="Users list"
      header={
        <>
          <StatusTabs />
          <UserTools />
        </>
      }
      footer={<Pagination total={totalPages} current={current} onPageChange={setPage} />}
    >
      <StatusKey />
      <UsersTable users={FAKE_USERS.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)} />
    </Panel>
  )
}
