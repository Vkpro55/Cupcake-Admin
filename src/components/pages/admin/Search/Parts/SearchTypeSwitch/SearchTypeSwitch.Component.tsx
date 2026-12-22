import { Badge } from '@/components/atoms'
import { SegmentedControl } from '@/components/molecules'
import { styles } from './SearchTypeSwitch.Styles'
import { SEARCH_TYPES, type SearchTypeSwitchProps } from './SearchTypeSwitch.Types'

const OPTIONS = SEARCH_TYPES.map((type) => ({
  value: type.id,
  label: type.isReady ? (
    type.label
  ) : (
    <>
      {type.label}
      <Badge tone="neutral" size="sm">
        <span className={styles.notYet}>Not yet</span>
      </Badge>
    </>
  ),
}))

/**
 * Does: picks what master search looks in; types that don't work yet carry a "Not yet" badge.
 * Gotcha: "Not yet" types stay clickable, so the page can explain they aren't ready.
 */
export function SearchTypeSwitch({ value, onChange }: SearchTypeSwitchProps) {
  return (
    <SegmentedControl
      options={OPTIONS}
      value={value.id}
      onChange={(id) => {
        const type = SEARCH_TYPES.find((t) => t.id === id)
        if (type) onChange(type)
      }}
      aria-label="Search in"
      canWrap
    />
  )
}
