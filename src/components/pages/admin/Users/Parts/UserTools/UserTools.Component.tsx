/**
 * Layer: pages > admin/Users > Parts/UserTools
 * Purpose: search, the four filter dropdowns and Show results
 * Used by: Users
 * TODO: none
 */

import { Button } from '@/components/atoms'
import { CheckboxGroup, ChoicePills, SearchBox } from '@/components/molecules'
import {
  CITIES,
  FILTER_TITLES,
  GENDERS,
  PLANS,
  filterButtonState,
  filterLabel,
} from '@/utils/UserFilters'
import type { FilterKey, UserFilters } from '@/types'
import { useUserFilters } from '@/hooks'
import { AgePicker } from '../AgePicker'
import { FilterButton } from '../FilterButton'
import { styles } from './UserTools.Styles'
import type { FilterGroupProps } from './UserTools.Types'

/**
 * Search, the four filter dropdowns and Show results for the users list.
 * The filters are written out one by one, not mapped: each value has its own type, and a loop
 * would lose it.
 * Gotcha: Show results only updates the applied filter state; the table doesn't read it yet.
 */
export function UserTools() {
  const { draft, applied, setDraft, clear, apply, hasChanges } = useUserFilters()
  return (
    <div className={styles.root}>
      <SearchBox placeholder="Name, email or ID" />
      <FilterGroup draft={draft} applied={applied} setDraft={setDraft} clear={clear} />
      <Button variant="primary" size="md" disabled={!hasChanges} onClick={apply}>
        Show results
      </Button>
    </div>
  )
}

// The four filter buttons. Split from UserTools only to keep each function short; UserTools owns
// the filter state because Show results needs it too.
function FilterGroup({ draft, applied, setDraft, clear }: FilterGroupProps) {
  // What every filter button shares; only the body inside differs.
  const buttonProps = (key: FilterKey) => ({
    label: filterLabel(draft, key),
    state: filterButtonState(draft, applied, key),
    title: FILTER_TITLES[key],
    onClear: () => {
      clear(key)
    },
  })
  const draftSetter =
    <K extends FilterKey>(key: K) =>
    (value: UserFilters[K]) => {
      setDraft(key, value)
    }

  return (
    <div role="group" aria-label="Filters" className={styles.filters}>
      <FilterButton {...buttonProps('plan')}>
        <ChoicePills
          options={PLANS}
          value={draft.plan}
          onChange={draftSetter('plan')}
          aria-label="Plan"
        />
      </FilterButton>
      <FilterButton {...buttonProps('city')}>
        <CheckboxGroup options={CITIES} value={draft.city} onChange={draftSetter('city')} />
      </FilterButton>
      <FilterButton {...buttonProps('age')}>
        <AgePicker value={draft.age} onChange={draftSetter('age')} />
      </FilterButton>
      <FilterButton {...buttonProps('gender')}>
        <ChoicePills
          options={GENDERS}
          value={draft.gender}
          onChange={draftSetter('gender')}
          aria-label="Gender"
        />
      </FilterButton>
    </div>
  )
}
