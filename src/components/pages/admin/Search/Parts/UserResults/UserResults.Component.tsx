/**
 * Layer: pages > admin/Search > Parts/UserResults
 * Purpose: master search results: count, filters, the users table
 * Used by: Search
 * TODO: none
 */

import { Panel } from '@/components/templates'
import { SearchFilters } from '../SearchFilters'
import { StatusKey, UsersTable } from '@/components/organisms'
import { styles } from './UserResults.Styles'
import type { UserResultsProps } from './UserResults.Types'

// Master search shows at most this many rows, with no pagination.
const RESULT_CAP = 100

/**
 * Master search results: the count, the filters, the users table and a note when capped.
 * @param users - the matches to show; only the first RESULT_CAP are rendered.
 * @returns the results panel; never null.
 * Gotcha: ponytail: shows every user it is given (the page passes the fake users). Filtering and
 * the no-match / too-short messages come with the search logic step.
 */
export function UserResults({ users }: UserResultsProps) {
  const isCapped = users.length > RESULT_CAP
  return (
    <Panel
      aria-label="Search results"
      headerLayout="bar"
      header={
        <>
          <span className={styles.count}>
            <strong className={styles.countTotal}>{users.length} users</strong>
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
      <UsersTable users={users.slice(0, RESULT_CAP)} />
    </Panel>
  )
}
