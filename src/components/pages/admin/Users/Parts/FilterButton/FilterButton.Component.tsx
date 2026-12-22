import { useId, useState } from 'react'
import { Button, Icon } from '@/components/atoms'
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
 * Does: a toolbar button for one filter, plus the panel it opens (title, body, Clear, Done).
 *   Knows nothing about filters: the body comes in as children and handles its own clicks.
 * Gotcha: a native popover, so the browser closes it on Esc, an outside click, or when another
 *   filter opens. The closed panel stays in the DOM and re-renders with the page; keep bodies cheap.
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
        <span className={styles.chevron}>
          <Icon name="chevronDown" size="sm" />
        </span>
      </button>

      <FilterPanel id={id} anchor={anchor} title={title} onClear={onClear} onOpenChange={setIsOpen}>
        {children}
      </FilterPanel>
    </>
  )
}
