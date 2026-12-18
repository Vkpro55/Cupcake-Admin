import { Search } from 'lucide-react'
import { styles } from './search-box.styles'

interface SearchBoxProps {
  placeholder: string
}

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
