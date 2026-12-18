interface ApplyBarProps {
  hasChanges: boolean
  onApply: () => void
}

/**
 * The Show results button. Presentational only.
 * @param hasChanges - some filter is edited but not applied; false disables the button.
 * @param onApply - called when Show results is clicked.
 * @returns the button; never null.
 * Gotcha: applying only updates filter state; the table doesn't read it yet.
 */
export function ApplyBar({ hasChanges, onApply }: ApplyBarProps) {
  return (
    <button
      type="button"
      disabled={!hasChanges}
      onClick={onApply}
      className="h-control-md rounded-sm bg-primary px-3.5 text-sm font-semibold whitespace-nowrap text-primary-fg hover:bg-primary-hover disabled:cursor-default disabled:opacity-50"
    >
      Show results
    </button>
  )
}
