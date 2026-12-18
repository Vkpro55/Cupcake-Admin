import { STATUS_TABS } from '../../statuses'

export function StatusTabs() {
  return (
    <div
      role="group"
      aria-label="Status"
      className="flex gap-0.5 self-start rounded-md bg-surface-muted p-0.75"
    >
      {STATUS_TABS.map((s) => (
        <button
          key={s.id}
          type="button"
          // pressed button : TODO: use url state to determine which status is active
          aria-pressed={s.id === 'active'}
          className="rounded-sm px-3 py-1.5 text-sm font-medium text-fg-secondary not-aria-pressed:hover:text-fg aria-pressed:bg-surface aria-pressed:text-accent-fg aria-pressed:shadow-xs"
        >
          {s.label}
        </button>
      ))}
    </div>
  )
}
