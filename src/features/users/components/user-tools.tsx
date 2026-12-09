import { CheckboxGroup } from '@/components/ui/checkbox-group'
import { ChoicePills } from '@/components/ui/choice-pills'
import { SearchBox } from '@/components/ui/search-box'
import {
  CITIES,
  FILTER_TITLES,
  GENDERS,
  PLANS,
  filterButtonState,
  filterLabel,
  type FilterKey,
  type UserFilters,
} from '../filters'
import { useUserFilters } from '../hooks/use-user-filters'
import { AgePicker } from './age-picker'
import { ApplyBar } from './apply-bar'
import { FilterButton } from './filter-button'

/**
 * Search, the four filter dropdowns and Show results for the users list.
 * The filters are written out one by one, not mapped: each value has its own type, and a loop
 * would lose it.
 */
export function UserTools() {
  const { draft, applied, setDraft, clear, apply, changedCount } = useUserFilters()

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
    <div className="flex items-center gap-2">
      <SearchBox placeholder="Name, email or ID" />
      <div role="group" aria-label="Filters" className="flex items-center gap-2">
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
      <ApplyBar changedCount={changedCount} onApply={apply} />
    </div>
  )
}
