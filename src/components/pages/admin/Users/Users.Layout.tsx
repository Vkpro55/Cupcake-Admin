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
