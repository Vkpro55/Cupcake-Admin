/**
 * Layer: molecules > SearchBox
 * Purpose: text input with a search icon
 * Used by: Search, UserTools
 * TODO: imports its icon from lucide-react directly (code.followups.md)
 */

import { Search } from 'lucide-react'
import { styles } from './SearchBox.Styles'
import type { SearchBoxProps } from './SearchBox.Types'

export function SearchBox({ placeholder }: SearchBoxProps) {
  return (
    <label className={styles.root}>
      <Search className={styles.icon} aria-hidden />
      <input
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        className={styles.input}
      />
    </label>
  )
}
