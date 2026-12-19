/**
 * Layer: pages > admin/Users
 * Purpose: the users list: status tabs, filters, table and pages
 * Used by: AppRouter
 * TODO: rows ignore filters and tabs until the users API exists
 */

import { Pagination } from '@/components/molecules'
import { Panel } from '@/components/templates'
import { useUsersUrlState } from '@/hooks'
import { StatusTabs, UserTools } from './Parts'
import { loadUsers } from './Users.Services'
import { StatusKey, UsersTable } from '@/components/organisms'

const PAGE_SIZE = 10

export function Users() {
  const { page, setPage } = useUsersUrlState()
  const users = loadUsers()
  // ponytail: fake rows sliced here, ignoring filters and tabs. The users data hook replaces this:
  // the backend returns one page plus the total count, and the hook clamps a stale page, keeps
  // the old rows while loading and drops responses for a page that's no longer current.
  const totalPages = Math.ceil(users.length / PAGE_SIZE)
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
      <UsersTable users={users.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)} />
    </Panel>
  )
}
