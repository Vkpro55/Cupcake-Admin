import { useState } from 'react'
import {
  EMPTY_FILTERS,
  FILTER_KEYS,
  isSameFilter,
  type FilterKey,
  type UserFilters,
} from '../filters'

/**
 * Draft and applied filters for the users list. Dropdowns edit the draft; apply() copies it to applied.
 * @returns draft, applied, setDraft(key, value), clear(key) (back to "Any"), apply(),
 *   changedCount (filters where draft ≠ applied).
 * Gotcha: applied lives in useState, so it resets on reload.
 */
export function useUserFilters() {
  // ponytail: applied in useState; docs/memory.md puts filters in the URL, move it with use-users-url-state.
  const [draft, setDraftState] = useState<UserFilters>(EMPTY_FILTERS)
  const [applied, setApplied] = useState<UserFilters>(EMPTY_FILTERS)

  // Generic so setDraft('plan', ['Mumbai']) is a type error: the value must match the key.
  function setDraft<K extends FilterKey>(key: K, value: UserFilters[K]) {
    setDraftState((prev) => ({ ...prev, [key]: value }))
  }

  return {
    draft,
    applied,
    setDraft,
    clear: (key: FilterKey) => {
      setDraft(key, EMPTY_FILTERS[key])
    },
    apply: () => {
      setApplied(draft)
    },
    changedCount: FILTER_KEYS.filter((key) => !isSameFilter(draft, applied, key)).length,
  }
}
