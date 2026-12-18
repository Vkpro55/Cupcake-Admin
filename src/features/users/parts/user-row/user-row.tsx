import type { ReactNode } from 'react'
import type { Gender, Plan } from '../../filters'
import { USER_STATUSES } from '../../statuses'
import type { User } from '../../user'
import { RowActions } from '../row-actions'

const GENDER_SHORT: Record<Gender, string> = { Female: 'F', Male: 'M', 'Non-binary': 'NB' }

const PLAN_BORDER: Record<Plan, string> = {
  Free: 'border-plan-free',
  Plus: 'border-plan-plus',
  Gold: 'border-plan-gold',
}

// Built once, not per render. en-IN groups as 1,23,456.
const countFormat = new Intl.NumberFormat('en-IN')
// "12 Mar 2025". UTC because joinedOn is a plain date: in local time, '2025-03-12' (read as UTC
// midnight) would show as 11 Mar west of Greenwich.
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

const CELL = 'border-b border-line-subtle px-3 py-2.5 whitespace-nowrap'
// The details row spans every column of the data row: 7 data cells + actions.
const COLUMN_COUNT = 8

function VerifiedIcon() {
  return (
    <svg viewBox="0 0 14 14" role="img" aria-label="Verified" className="size-3.5 shrink-0">
      <circle cx="7" cy="7" r="7" className="fill-primary" />
      <path
        d="M4.3 7.2l1.8 1.8 3.6-3.7"
        fill="none"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary-fg"
      />
    </svg>
  )
}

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

// ponytail: shows only fields User has. The design's swipe rate, photos, devices and email wait
// for the API (the design marks this layout as a placeholder too).
function UserDetails({ user }: { user: User }) {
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

interface UserRowProps {
  user: User
  isOpen: boolean
  onToggle: () => void
}

/**
 * One user in the users table: the data row, plus a details row under it while open.
 * @param user - the row's data; renders whatever it gets, no checks.
 * @param isOpen - shows the details row; the table decides, so only one row is open at a time.
 * @param onToggle - called on a click anywhere on the row, or Enter / Space while the row has focus.
 * @returns one or two <tr>s; must sit inside a <tbody>.
 * Gotcha: the whole row is the click target, so buttons inside it must stop their clicks
 * (RowActions does). Screen readers don't announce aria-expanded on a plain table row.
 */
export function UserRow({ user, isOpen, onToggle }: UserRowProps) {
  return (
    <>
      <tr
        tabIndex={0}
        aria-expanded={isOpen}
        onClick={onToggle}
        onKeyDown={(event) => {
          // Only the row's own keys: Enter on a button inside must not toggle the row too.
          if (event.target !== event.currentTarget) return
          if (event.key !== 'Enter' && event.key !== ' ') return
          event.preventDefault()
          onToggle()
        }}
        className="cursor-pointer text-fg-secondary hover:bg-surface-subtle focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus"
      >
        <DataCells user={user} />
      </tr>
      {isOpen ? (
        <tr className="bg-accent-faint">
          <td colSpan={COLUMN_COUNT} className="border-b border-line-subtle px-4.5 pb-4">
            <UserDetails user={user} />
          </td>
        </tr>
      ) : null}
    </>
  )
}

// The data row's 8 cells, split out of UserRow only to keep each function short.
function DataCells({ user }: { user: User }) {
  const status = USER_STATUSES[user.status]
  const hasReports = user.reports > 0
  return (
    <>
      <td className={`${CELL} pl-4.5`}>
        <div className="flex items-center gap-2.5">
          <span
            role="img"
            aria-label={status.label}
            title={status.label}
            className={`size-2 shrink-0 rounded-full ${status.dotClass}`}
          />
          <span className="flex items-center gap-1.25 font-medium text-fg">
            {user.name}
            {user.isVerified ? <VerifiedIcon /> : null}
          </span>
        </div>
      </td>
      <td className={`${CELL} tabular`}>
        {user.age} · {GENDER_SHORT[user.gender]}
      </td>
      <td className={CELL}>{user.city}</td>
      <td className={CELL}>
        <span
          className={`inline-block rounded-full border px-2.5 py-px text-xs font-medium ${PLAN_BORDER[user.plan]}`}
        >
          {user.plan}
        </span>
      </td>
      <td className={`${CELL} tabular text-right text-fg`}>{countFormat.format(user.matches)}</td>
      <td
        className={`${CELL} tabular text-right ${hasReports ? 'font-semibold text-warning-fg' : 'text-fg-muted'}`}
      >
        {hasReports ? countFormat.format(user.reports) : '—'}
      </td>
      <td className={`${CELL} tabular`}>{dateFormat.format(new Date(user.joinedOn))}</td>
      <td className="border-b border-line-subtle pr-4.5 text-right whitespace-nowrap">
        <RowActions user={user} />
      </td>
    </>
  )
}
