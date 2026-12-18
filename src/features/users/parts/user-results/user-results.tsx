import { Panel } from '@/components/templates'
import { FAKE_USERS } from '../../fake-users'
import { SearchFilters } from '../search-filters'
import { StatusKey } from '../status-key'
import { UsersTable } from '../users-table'
import { styles } from './user-results.styles'

// Master search shows at most this many rows, with no pagination.
const RESULT_CAP = 100

/**
 * Master search results: the count, the filters, the users table and a note when capped.
 * @returns the results panel; never null.
 * Gotcha: ponytail: always the fake users. Filtering and the no-match / too-short messages come
 * with the search logic step.
 */
export function UserResults() {
  const isCapped = FAKE_USERS.length > RESULT_CAP
  return (
    <Panel
      aria-label="Search results"
      headerLayout="bar"
      header={
        <>
          <span className={styles.count}>
            <strong className={styles.countTotal}>{FAKE_USERS.length} users</strong>
            {isCapped ? ` found · showing the first ${String(RESULT_CAP)}` : ' found'}
          </span>
          <SearchFilters />
        </>
      }
      footerTone="note"
      footer={
        isCapped ? (
          <p>
            Only the first {RESULT_CAP} matches are shown. Type more of the name, or use the filters
            to narrow it down.
          </p>
        ) : undefined
      }
    >
      <StatusKey />
      <UsersTable users={FAKE_USERS.slice(0, RESULT_CAP)} />
    </Panel>
  )
}
