import { useState } from 'react'
import { SearchBox } from '@/components/molecules'
import { SEARCH_TYPES, SearchTypeSwitch, UserResults, type SearchType } from './Parts'
import { loadUsers } from './Search.Services'
import { styles } from './Search.Styles'

export function Search() {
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
