/**
 * Layer: pages > admin/Search > Parts/SearchFilters
 * Purpose: the small filter dropdowns in the results header
 * Used by: UserResults
 * TODO: the picks filter nothing yet
 */

import { Select } from '@/components/molecules'
import { GENDERS, PLANS } from '@/utils/UserFilters'
import { USER_STATUSES } from '@/utils/UserStatus'
import { styles } from './SearchFilters.Styles'

const FILTERS: readonly { label: string; options: readonly string[] }[] = [
  { label: 'Gender', options: GENDERS },
  { label: 'Age', options: ['18–25', '26–30', '31–40'] },
  { label: 'Status', options: Object.values(USER_STATUSES).map((status) => status.label) },
  { label: 'Plan', options: PLANS },
]

/**
 * The small filter dropdowns in the search results header.
 * @returns the group of selects; never null.
 * Gotcha: UI only. The picks are uncontrolled and filter nothing yet.
 */
export function SearchFilters() {
  return (
    <div role="group" aria-label="Filters" className={styles.root}>
      {FILTERS.map(({ label, options }) => (
        <Select key={label} size="sm" aria-label={label} defaultValue="">
          <option value="">{label}: Any</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {label}: {option}
            </option>
          ))}
        </Select>
      ))}
    </div>
  )
}
