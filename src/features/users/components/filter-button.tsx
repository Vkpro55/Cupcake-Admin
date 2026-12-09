import { useId, useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

export type FilterButtonState = 'idle' | 'pending' | 'applied'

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
    <div
      id={id}
      popover="auto"
      role="dialog"
      aria-labelledby={titleId}
      tabIndex={-1}
      style={{ positionAnchor: anchor }}
      onToggle={(event) => {
        const isOpen = event.newState === 'open'
        onOpenChange(isOpen)
        // The browser doesn't move focus into a popover; closing returns it to the button.
        if (isOpen) event.currentTarget.focus()
      }}
      // open:flex, not flex: a plain display class would override the browser's hidden state.
      className="popover-below w-popover flex-col gap-3 rounded-md border border-line bg-surface px-4 py-3.5 text-fg shadow-popover open:flex focus-visible:shadow-popover"
    >
      <h2 id={titleId} className="text-md font-semibold">
        {title}
      </h2>
      {children}
      <div className="flex items-center justify-between border-t border-line-subtle pt-3">
        <button
          type="button"
          onClick={onClear}
          className="h-control-sm rounded-sm px-2 text-sm font-medium text-fg-muted hover:bg-surface-hover"
        >
          Clear
        </button>
        <button
          type="button"
          popoverTarget={id}
          popoverTargetAction="hide"
          className="h-control-sm rounded-sm border border-line-input bg-surface px-3.5 text-sm font-medium hover:border-fg"
        >
          Done
        </button>
      </div>
    </div>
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
        <ChevronDown className="size-3 shrink-0 group-aria-expanded:rotate-180" aria-hidden />
      </button>

      <FilterPanel id={id} anchor={anchor} title={title} onClear={onClear} onOpenChange={setIsOpen}>
        {children}
      </FilterPanel>
    </>
  )
}
