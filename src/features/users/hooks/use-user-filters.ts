import { useState } from 'react'
import {
  EMPTY_FILTERS,
  FILTER_KEYS,
  isSameFilter,
  type FilterKey,
  type UserFilters,
} from '../filters'
import { useUsersUrlState } from './use-users-url-state'

/**
 * Draft and applied filters for the users list. Applied comes from the URL; dropdowns edit the
 * draft; apply() writes the draft to the URL.
 * @returns draft, applied, setDraft(key, value), clear(key) (back to "Any"), apply(),
 *   changedCount (filters where draft ≠ applied).
 * Gotcha: edits not yet applied are dropped whenever the URL changes (Back, reload, a pasted link).
 */
export function useUserFilters() {
  const { filters: applied, query, setFilters } = useUsersUrlState()
  // Only the edits are state, tied to the URL they were made on; the draft is computed from them.
  const [edits, setEdits] = useState<{ query: string; values: Partial<UserFilters> }>({
    query,
    values: {},
  })
  // The URL moved on, so the edits are stale. apply() can't clear them itself: the router commits
  // the new URL in a later transition, and clearing early shows the old filters for one render.
  // Reset during render (not in an effect) so React redoes this render before anything shows.
  if (edits.query !== query) setEdits({ query, values: {} })
  const draft: UserFilters = { ...applied, ...edits.values }

  // Generic so setDraft('plan', ['Mumbai']) is a type error: the value must match the key.
  function setDraft<K extends FilterKey>(key: K, value: UserFilters[K]) {
    setEdits((prev) => ({ ...prev, values: { ...prev.values, [key]: value } }))
  }

  return {
    draft,
    applied,
    setDraft,
    clear: (key: FilterKey) => {
      setDraft(key, EMPTY_FILTERS[key])
    },
    apply: () => {
      setFilters(draft)
    },
    changedCount: FILTER_KEYS.filter((key) => !isSameFilter(draft, applied, key)).length,
  }
}
