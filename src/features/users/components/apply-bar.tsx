interface ApplyBarProps {
  changedCount: number
  onApply: () => void
}

/**
 * The Show results button. Presentational only.
 * @param changedCount - filters edited but not applied; 0 disables the button.
 * @param onApply - called when Show results is clicked.
 * @returns the button; never null.
 * Gotcha: applying only updates filter state; the table doesn't read it yet.
 */
export function ApplyBar({ changedCount, onApply }: ApplyBarProps) {
  return (
    <button
      type="button"
      disabled={changedCount === 0}
      onClick={onApply}
      className="h-control-md rounded-sm bg-primary px-3.5 text-sm font-semibold whitespace-nowrap text-primary-fg hover:bg-primary-hover disabled:cursor-default disabled:opacity-50"
    >
      Show results
    </button>
  )
}
