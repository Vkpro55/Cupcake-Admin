import { useState } from 'react'
import { EMPTY_FILTERS, FILTER_KEYS, isSameFilter } from '@/utils/UserFilters'
import type { FilterKey, UserFilters } from '@/types'
import { useUsersUrlState } from '../useUsersUrlState'

/**
 * Does: holds the draft and applied filters for the users list. Applied comes from the URL;
 *   dropdowns edit the draft; apply() writes the draft to the URL.
 * Output: draft, applied, setDraft(key, value), clear(key) (back to "Any"), apply(), and
 *   hasChanges (some filter's draft ≠ applied).
 * Gotcha: unapplied edits are dropped whenever the applied filters change (Back, a pasted link).
 *   Changing only the page keeps them.
 */
export function useUserFilters() {
  const { filters: applied, filtersQuery, setFilters } = useUsersUrlState()
  // Only the edits are state, tied to the filters they were made on; the draft is computed from them.
  const [edits, setEdits] = useState<{ filtersQuery: string; values: Partial<UserFilters> }>({
    filtersQuery,
    values: {},
  })
  // The filters moved on, so the edits are stale. apply() can't clear them itself: the router
  // commits the new URL in a later transition, and clearing early shows the old filters for one
  // render. Reset during render (not in an effect) so React redoes this render before anything shows.
  if (edits.filtersQuery !== filtersQuery) setEdits({ filtersQuery, values: {} })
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
    hasChanges: FILTER_KEYS.some((key) => !isSameFilter(draft, applied, key)),
  }
}
