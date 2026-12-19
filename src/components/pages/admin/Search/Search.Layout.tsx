/**
 * Layer: pages > admin/Search
 * Purpose: master search: pick what to search, type a query, see matching users
 * Used by: AppRouter
 * TODO: the query and filters do nothing yet
 */

import { useState } from 'react'
import { SearchBox } from '@/components/molecules'
import { SEARCH_TYPES, SearchTypeSwitch, UserResults, type SearchType } from './Parts'
import { loadUsers } from './Search.Services'
import { styles } from './Search.Styles'

/**
 * Master search: pick what to search (only Users works yet), type a query, see matching users.
 * @returns the page; never null.
 * Gotcha: UI only. The query and the filters do nothing yet; the results are always the fake
 * users, capped at UserResults' cap.
 */
export function Search() {
  // ponytail: search type sits in useState, not the URL (claude-instructions/knowledge/knowledge.md),
  // since only Users works yet: a reload or a copied link always opens Users. Move it into a URL
  // hook when a second type is ready.
  const [searchType, setSearchType] = useState<SearchType>(SEARCH_TYPES[0])
  return (
    <div className={styles.root}>
      <div className={styles.search}>
        <SearchTypeSwitch value={searchType} onChange={setSearchType} />
        <SearchBox
          placeholder={
            searchType.isReady
              ? 'Search users by name, phone, email or user ID (usr_…)'
              : `${searchType.label} search isn’t available yet`
          }
        />
      </div>
      {searchType.isReady ? (
        <UserResults users={loadUsers()} />
      ) : (
        <p className={styles.unavailable}>
          {searchType.label} search isn’t available yet. We’ll add it once we decide how its results
          should look. For now, search in Users.
        </p>
      )}
    </div>
  )
}
