/**
 * Layer: molecules > SearchBox
 * Purpose: text input with a search icon
 * Used by: Search, UserTools
 * TODO: none
 */

import { Icon } from '@/components/atoms'
import { styles } from './SearchBox.Styles'
import type { SearchBoxProps } from './SearchBox.Types'

export function SearchBox({ placeholder }: SearchBoxProps) {
  return (
    <label className={styles.root}>
      <Icon name="search" size="lg" />
      <input
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        className={styles.input}
      />
    </label>
  )
}
