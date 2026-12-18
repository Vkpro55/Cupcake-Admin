import { useState } from 'react'
import { SearchBox } from '@/components/molecules'
import { FAKE_USERS } from '../fake-users'
import { GENDERS, PLANS } from '../filters'
import { USER_STATUSES } from '../statuses'
import { StatusKey } from '../parts/status-key'
import { UsersTable } from '../parts/users-table'

// Master search shows at most this many rows, with no pagination.
const RESULT_CAP = 100

const SEARCH_TYPES = [
  { id: 'users', label: 'Users', isReady: true },
  { id: 'transactions', label: 'Transactions', isReady: false },
  { id: 'matches', label: 'Matches', isReady: false },
] as const

type SearchType = (typeof SEARCH_TYPES)[number]

const FILTERS: readonly { label: string; options: readonly string[] }[] = [
  { label: 'Gender', options: GENDERS },
  { label: 'Age', options: ['18–25', '26–30', '31–40'] },
  { label: 'Status', options: Object.values(USER_STATUSES).map((status) => status.label) },
  { label: 'Plan', options: PLANS },
]

/**
 * Master search: pick what to search (only Users works yet), type a query, see matching users.
 * @returns the page; never null.
 * Gotcha: UI only. The query and the filters do nothing yet; the results are always the fake
 * users, capped at RESULT_CAP.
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

function SearchTypeSwitch({
  value,
  onChange,
}: {
  value: SearchType
  onChange: (type: SearchType) => void
}) {
  return (
    <div
      role="group"
      aria-label="Search in"
      className="flex flex-wrap gap-0.5 self-start rounded-md bg-surface-muted p-0.75"
    >
      {SEARCH_TYPES.map((type) => (
        <button
          key={type.id}
          type="button"
          aria-pressed={type.id === value.id}
          onClick={() => {
            onChange(type)
          }}
          className="flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-sm font-medium text-fg-secondary not-aria-pressed:hover:text-fg aria-pressed:bg-surface aria-pressed:text-accent-fg aria-pressed:shadow-xs"
        >
          {type.label}
          {type.isReady ? null : (
            <span className="rounded-full border border-line-input px-1.75 text-2xs font-medium text-fg-muted">
              Not yet
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

// ponytail: always the fake users. Filtering and the no-match / too-short messages come with
// the search logic step.
function UserResults() {
  const isCapped = FAKE_USERS.length > RESULT_CAP
  return (
    <section
      aria-label="Search results"
      className="flex min-w-0 flex-col rounded-md border border-line bg-surface"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-line-subtle px-4.5 py-3">
        <span className="tabular text-sm text-fg-secondary">
          <strong className="font-semibold text-fg">{FAKE_USERS.length} users</strong>
          {isCapped ? ` found · showing the first ${String(RESULT_CAP)}` : ' found'}
        </span>
        <SearchFilters />
      </div>
      <StatusKey />
      <div className="overflow-x-auto">
        <UsersTable users={FAKE_USERS.slice(0, RESULT_CAP)} />
      </div>
      {isCapped ? (
        <p className="border-t border-line-subtle bg-surface-subtle px-4.5 py-3 text-sm text-fg-muted">
          Only the first {RESULT_CAP} matches are shown. Type more of the name, or use the filters
          to narrow it down.
        </p>
      ) : null}
    </section>
  )
}

function SearchFilters() {
  return (
    <div role="group" aria-label="Filters" className="flex flex-wrap items-center gap-1.5">
      {FILTERS.map(({ label, options }) => (
        <select
          key={label}
          aria-label={label}
          defaultValue=""
          className="h-control-sm cursor-pointer rounded-sm border border-line-input bg-surface px-1.5 text-sm text-fg"
        >
          <option value="">{label}: Any</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {label}: {option}
            </option>
          ))}
        </select>
      ))}
    </div>
  )
}
