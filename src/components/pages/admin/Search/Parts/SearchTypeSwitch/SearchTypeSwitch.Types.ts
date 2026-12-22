// What master search can search in. Only Users works yet.
export const SEARCH_TYPES = [
  { id: 'users', label: 'Users', isReady: true },
  { id: 'transactions', label: 'Transactions', isReady: false },
  { id: 'matches', label: 'Matches', isReady: false },
] as const

export type SearchType = (typeof SEARCH_TYPES)[number]

export interface SearchTypeSwitchProps {
  value: SearchType
  /** Gets the clicked type, even when it's already picked. */
  onChange: (type: SearchType) => void
}
