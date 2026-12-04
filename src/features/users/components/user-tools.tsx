import { SearchBox } from '@/components/ui/search-box'
import { FILTERS } from '../filters'
import { ApplyBar } from './apply-bar'
import { FilterButton } from './filter-button'

/** Search, filter buttons and Show results for the users list. Lays out only; owns no state. */
export function UserTools() {
  return (
    <div className="flex items-center gap-2">
      <SearchBox placeholder="Name, email or ID" />

      <div role="group" aria-label="Filters" className="flex items-center gap-2">
        {FILTERS.map(({ key, label }) => (
          <FilterButton key={key} label={label} state="idle" />
        ))}
      </div>

      <ApplyBar changedCount={0} />
    </div>
  )
}
