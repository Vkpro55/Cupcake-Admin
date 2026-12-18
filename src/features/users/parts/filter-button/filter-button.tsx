import { useId, useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { Button, Popover } from '@/components/molecules'
import type { FilterButtonState } from '../../filters'

const STATE_CLASSES: Record<FilterButtonState, string> = {
  idle: 'border-line-input bg-surface text-fg hover:border-fg aria-expanded:border-fg',
  pending: 'border-dashed border-primary bg-surface text-accent-fg',
  applied: 'border-accent-line bg-accent-subtle text-accent-fg',
}

interface FilterPanelProps {
  id: string
  anchor: string
  title: string
  onClear: () => void
  onOpenChange: (isOpen: boolean) => void
  children: ReactNode
}

// The frame every filter shares. Never looks inside children.
function FilterPanel({ id, anchor, title, onClear, onOpenChange, children }: FilterPanelProps) {
  const titleId = useId()
  return (
    <Popover
      id={id}
      anchor={anchor}
      variant="panel"
      role="dialog"
      aria-labelledby={titleId}
      tabIndex={-1}
      onToggle={(event) => {
        const isOpen = event.newState === 'open'
        onOpenChange(isOpen)
        // The browser doesn't move focus into a popover; closing returns it to the button.
        if (isOpen) event.currentTarget.focus()
      }}
    >
      <h2 id={titleId} className="text-md font-semibold">
        {title}
      </h2>
      {children}
      <div className="flex items-center justify-between border-t border-line-subtle pt-3">
        <Button variant="ghost" size="sm" onClick={onClear}>
          Clear
        </Button>
        <Button variant="secondary" size="sm" popoverTarget={id} popoverTargetAction="hide">
          Done
        </Button>
      </div>
    </Popover>
  )
}

interface FilterButtonProps {
  label: string
  state: FilterButtonState
  title: string
  onClear: () => void
  children: ReactNode
}

/**
 * Toolbar button for one filter, plus the dropdown panel it opens (title, body, Clear, Done).
 * Knows nothing about filters: the body comes in as children and handles its own clicks.
 * @param label - button text ("Plan", or "Plan: Gold" once a value is picked).
 * @param state - idle | pending (picked, not applied) | applied; only changes the button's look.
 * @param title - panel heading, also the panel's accessible name.
 * @param onClear - resets this filter; the panel stays open.
 * @param children - the body shown between title and footer.
 * @returns the button and its panel; never null.
 * Gotcha: built on the native Popover API, so the browser closes it on Esc, an outside click,
 * or when another filter opens. The panel stays in the DOM while closed (hidden), so it renders
 * on every page render; keep bodies cheap.
 */
export function FilterButton({ label, state, title, onClear, children }: FilterButtonProps) {
  const id = useId()
  // Each button needs its own anchor name, or every panel would sit under the last button.
  const anchor = `--${id}`
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        popoverTarget={id}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        style={{ anchorName: anchor }}
        className={`group flex h-control-md items-center gap-1.5 rounded-sm border pr-2.5 pl-3 text-sm font-medium whitespace-nowrap ${STATE_CLASSES[state]}`}
      >
        {state === 'pending' && <span className="size-1.5 rounded-full bg-primary" aria-hidden />}
        {label}
        <ChevronDown className="size-3 shrink-0 group-aria-expanded:rotate-180" />
      </button>

      <FilterPanel id={id} anchor={anchor} title={title} onClear={onClear} onOpenChange={setIsOpen}>
        {children}
      </FilterPanel>
    </>
  )
}
