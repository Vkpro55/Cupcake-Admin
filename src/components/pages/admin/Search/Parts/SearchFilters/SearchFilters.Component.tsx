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
