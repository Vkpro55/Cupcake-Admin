/**
 * Layer: pages > admin/Users > Parts/FilterButton
 * Purpose: toolbar button for one filter plus its dropdown panel
 * Used by: UserTools
 * TODO: imports its icon from lucide-react directly (code.followups.md)
 */

import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/atoms'
import { Popover } from '@/components/molecules'
import { styles } from './FilterButton.Styles'
import type { FilterButtonProps, FilterPanelProps } from './FilterButton.Types'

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
      <h2 id={titleId} className={styles.panelTitle}>
        {title}
      </h2>
      {children}
      <div className={styles.panelFooter}>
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
        data-state={state}
        className={styles.trigger}
      >
        {state === 'pending' && <span className={styles.pendingDot} aria-hidden />}
        {label}
        <ChevronDown className={styles.chevron} />
      </button>

      <FilterPanel id={id} anchor={anchor} title={title} onClear={onClear} onOpenChange={setIsOpen}>
        {children}
      </FilterPanel>
    </>
  )
}
