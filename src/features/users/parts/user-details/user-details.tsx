import type { ReactNode } from 'react'
import { USER_STATUSES } from '../../statuses'
import type { User } from '../../user'
import { countFormat, dateFormat } from '../../user-format'

const SECTION_TITLE = 'mb-1 text-2xs font-semibold tracking-wider text-fg-muted uppercase'

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[140px_minmax(0,1fr)] gap-3 border-b border-line-subtle py-2.25 text-sm">
      <span className="text-fg-muted">{label}</span>
      <span className="text-fg">{children}</span>
    </div>
  )
}

function Tile({
  label,
  value,
  note,
  isWarning,
}: {
  label: string
  value: string
  note: string
  isWarning: boolean
}) {
  return (
    <div className="flex flex-col gap-1 border-r border-line-subtle px-5 py-4">
      <span className="flex items-center gap-1.5 text-sm text-fg-secondary">
        {isWarning ? <span className="size-1.5 rounded-full bg-warning-fg" /> : null}
        {label}
      </span>
      <span
        className={`tabular text-3xl font-semibold tracking-tight ${isWarning ? 'text-warning-fg' : 'text-fg'}`}
      >
        {value}
      </span>
      <span className={`text-xs ${isWarning ? 'text-warning-fg' : 'text-fg-muted'}`}>{note}</span>
    </div>
  )
}

/**
 * The expanded part of a users-table row: two count tiles, then Profile and Account fields.
 * @param user - whose details; renders whatever it gets, no checks.
 * @returns a fixed-height, scrollable region; never null.
 * Gotcha: ponytail: shows only fields User has. The design's swipe rate, photos, devices and email
 * wait for the API (the design marks this layout as a placeholder too).
 */
export function UserDetails({ user }: { user: User }) {
  const hasReports = user.reports > 0
  return (
    <div
      role="region"
      aria-label={`Details for ${user.name}`}
      // Focusable so keyboard users can scroll the box.
      tabIndex={0}
      className="h-75 overflow-x-hidden overflow-y-auto rounded-md border border-line bg-surface whitespace-normal"
    >
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] border-b border-line-subtle">
        <Tile
          label="Total matches"
          value={countFormat.format(user.matches)}
          note="Since joining"
          isWarning={false}
        />
        <Tile
          label="Reports"
          value={countFormat.format(user.reports)}
          note={hasReports ? 'Needs review' : 'None so far'}
          isWarning={hasReports}
        />
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))]">
        <div className="border-r border-line-subtle px-5 py-4">
          <div className={SECTION_TITLE}>Profile</div>
          <Field label="User ID">{user.id}</Field>
          <Field label="Age · gender">
            {user.age} · {user.gender}
          </Field>
          <Field label="City">{user.city}</Field>
        </div>
        <div className="px-5 py-4">
          <div className={SECTION_TITLE}>Account</div>
          <Field label="Status">{USER_STATUSES[user.status].label}</Field>
          <Field label="Joined">{dateFormat.format(new Date(user.joinedOn))}</Field>
          <Field label="Plan">{user.plan}</Field>
          <Field label="Verification">{user.isVerified ? 'Verified' : 'Not verified'}</Field>
        </div>
      </div>
    </div>
  )
}
