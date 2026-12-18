import { useState } from 'react'
import { SearchBox } from '@/components/molecules'
import { SEARCH_TYPES, SearchTypeSwitch, type SearchType } from '../parts/search-type-switch'
import { UserResults } from '../parts/user-results'

/**
 * Master search: pick what to search (only Users works yet), type a query, see matching users.
 * @returns the page; never null.
 * Gotcha: UI only. The query and the filters do nothing yet; the results are always the fake
 * users, capped at UserResults' cap.
 */
export function UserSearchPage() {
  // ponytail: search type sits in useState, not the URL (claude-instructions/knowledge/knowledge.md),
  // since only Users works yet: a reload or a copied link always opens Users. Move it into a URL
  // hook when a second type is ready.
  const [searchType, setSearchType] = useState<SearchType>(SEARCH_TYPES[0])
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-2.5">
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
        <UserResults />
      ) : (
        <p className="rounded-md border border-line bg-surface px-4.5 py-8 text-center text-fg-muted">
          {searchType.label} search isn’t available yet. We’ll add it once we decide how its results
          should look. For now, search in Users.
        </p>
      )}
    </div>
  )
}
