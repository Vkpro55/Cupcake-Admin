import { Fragment, useId } from 'react'
import { Ban, Check, Ellipsis, Pause, Play, Trash, type LucideIcon } from 'lucide-react'
import { STATUS_ACTIONS, USER_STATUSES, type UserAction } from '../../statuses'
import type { User } from '../../user'

const ACTION_UI: Record<UserAction, { label: string; Icon: LucideIcon }> = {
  clearFlag: { label: 'Clear flag', Icon: Check },
  unsuspend: { label: 'Unsuspend', Icon: Play },
  unban: { label: 'Unban', Icon: Play },
  suspend: { label: 'Suspend', Icon: Pause },
  ban: { label: 'Ban', Icon: Ban },
  delete: { label: 'Delete', Icon: Trash },
}

/**
 * The Edit button and the ⋯ menu of what an admin may do to this user, given their status.
 * @param user - whose actions; the menu lists STATUS_ACTIONS[user.status].
 * @returns the two buttons plus the menu (a native popover); never null.
 * Gotcha: clicks here stop at this component, so they never toggle the row they sit in.
 */
export function RowActions({ user }: { user: User }) {
  const id = useId()
  // Each ⋯ button needs its own anchor name, or every menu would sit under the last one.
  const anchor = `--${id}`

  return (
    // Not interactive itself: it only keeps clicks on the buttons and menu from reaching the row.
    <div
      className="inline-flex items-center gap-1"
      onClick={(event) => {
        event.stopPropagation()
      }}
    >
      {/* ponytail: UI only. Edit and the menu items do nothing yet; wire them to the edit panel and actions API. */}
      <button
        type="button"
        aria-label={`Edit ${user.name}`}
        className="h-control-sm rounded-md border border-line-input bg-surface px-3.5 text-sm font-medium text-fg hover:border-fg"
      >
        Edit
      </button>
      <button
        type="button"
        popoverTarget={id}
        aria-label={`More actions for ${user.name}`}
        style={{ anchorName: anchor }}
        className="inline-flex size-control-sm items-center justify-center rounded-sm border border-transparent text-fg-muted hover:border-fg"
      >
        <Ellipsis className="size-4" />
      </button>
      <ActionsMenu id={id} anchor={anchor} user={user} />
    </div>
  )
}

// The ⋯ menu itself: a native popover under its button, closed by Esc, an outside click or a pick.
function ActionsMenu({ id, anchor, user }: { id: string; anchor: string; user: User }) {
  return (
    <div
      id={id}
      popover="auto"
      role="group"
      aria-label={`Actions for ${user.name}`}
      style={{ positionAnchor: anchor }}
      // open:flex, not flex: a plain display class would override the browser's hidden state.
      className="popover-below w-52.5 flex-col gap-0.5 rounded-lg border border-line bg-surface p-1.5 text-left shadow-dropdown open:flex"
    >
      {STATUS_ACTIONS[user.status].map((action) => {
        const { label, Icon } = ACTION_UI[action]
        const isDelete = action === 'delete'
        return (
          <Fragment key={action}>
            {isDelete ? <hr className="mx-0.5 my-1 border-line-subtle" /> : null}
            <button
              type="button"
              popoverTarget={id}
              popoverTargetAction="hide"
              className={`flex h-9.5 items-center gap-2.5 rounded-md px-2.5 text-base font-medium hover:bg-surface-muted focus-visible:bg-surface-muted ${isDelete ? 'text-danger-fg' : 'text-fg'}`}
            >
              <Icon
                className={`size-4 ${isDelete || action === 'ban' ? 'text-danger-fg' : 'text-fg-muted'}`}
              />
              {label}
            </button>
          </Fragment>
        )
      })}
      <div className="mt-1 border-t border-line-subtle px-2.5 pt-1.5 pb-0.5 text-2xs text-fg-muted">
        Status: {USER_STATUSES[user.status].label}
      </div>
    </div>
  )
}
