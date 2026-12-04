import { ChevronDown } from 'lucide-react'

export type FilterButtonState = 'idle' | 'pending' | 'applied'

interface FilterButtonProps {
  label: string
  state: FilterButtonState
}

const STATE_CLASSES: Record<FilterButtonState, string> = {
  idle: 'border-line-input bg-surface text-fg hover:border-fg aria-expanded:border-fg',
  pending: 'border-dashed border-primary bg-surface text-accent-fg',
  applied: 'border-accent-line bg-accent-subtle text-accent-fg',
}

/**
 * Toolbar button for one filter. Presentational only.
 * @param label - text on the button ("Plan", or "Plan: Gold" once a value is picked).
 * @param state - idle | pending (picked, not applied) | applied; only changes the look.
 * @returns the button; never null.
 * Gotcha: no dropdown yet — aria-expanded is always false until the panel exists.
 */
export function FilterButton({ label, state }: FilterButtonProps) {
  return (
    <button
      type="button"
      aria-expanded={false}
      className={`flex h-control-md items-center gap-1.5 rounded-sm border pr-2.5 pl-3 text-sm font-medium whitespace-nowrap ${STATE_CLASSES[state]}`}
    >
      {state === 'pending' && <span className="size-1.5 rounded-full bg-primary" aria-hidden />}
      {label}
      <ChevronDown className="size-3 shrink-0" aria-hidden />
    </button>
  )
}
