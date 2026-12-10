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
 * Gotcha: edits not yet applied are lost on reload, and they stay on top of the new applied
 * filters after Back.
 */
export function useUserFilters() {
  const { filters: applied, setFilters } = useUsersUrlState()
  // Only the edits are state. The draft is computed from them, so it follows applied when the URL
  // changes (Back, a pasted link).
  const [edits, setEdits] = useState<Partial<UserFilters>>({})
  const draft: UserFilters = { ...applied, ...edits }

  // Generic so setDraft('plan', ['Mumbai']) is a type error: the value must match the key.
  function setDraft<K extends FilterKey>(key: K, value: UserFilters[K]) {
    setEdits((prev) => ({ ...prev, [key]: value }))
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
      setEdits({})
    },
    changedCount: FILTER_KEYS.filter((key) => !isSameFilter(draft, applied, key)).length,
  }
}
