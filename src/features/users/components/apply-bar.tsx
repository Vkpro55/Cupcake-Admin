interface ApplyBarProps {
  changedCount: number
}

/**
 * "N changes not applied" hint plus the Show results button. Presentational only.
 * @param changedCount - filters edited but not applied; 0 hides the hint and disables the button.
 * @returns the bar; never null.
 * Gotcha: the button has no onClick yet — applying filters isn't wired.
 */
export function ApplyBar({ changedCount }: ApplyBarProps) {
  return (
    <div className="flex items-center gap-2">
      {changedCount > 0 && (
        <span className="text-xs whitespace-nowrap text-fg-muted">
          {changedCount} {changedCount === 1 ? 'change' : 'changes'} not applied
        </span>
      )}
      <button
        type="button"
        disabled={changedCount === 0}
        className="h-control-md rounded-sm bg-primary px-3.5 text-sm font-semibold text-primary-fg hover:bg-primary-hover disabled:cursor-default disabled:opacity-50"
      >
        Show results
      </button>
    </div>
  )
}
