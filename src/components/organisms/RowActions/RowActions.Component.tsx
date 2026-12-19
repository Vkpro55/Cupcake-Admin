/**
 * Layer: organisms > RowActions
 * Purpose: Edit button and the actions menu allowed for the user's status
 * Used by: UserRow
 * TODO: imports its icons from lucide-react directly; Edit and the menu do nothing yet (code.followups.md)
 */

import { Fragment, useId } from 'react'
import { Ban, Check, Ellipsis, Pause, Play, Trash, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/atoms'
import { Popover } from '@/components/molecules'
import { cx } from '@/utils/ClassNames'
import type { UserAction } from '@/types'
import { STATUS_ACTIONS, USER_STATUSES } from '@/utils/UserStatus'
import { styles } from './RowActions.Styles'
import type { ActionsMenuProps, RowActionsProps } from './RowActions.Types'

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
export function RowActions({ user }: RowActionsProps) {
  const id = useId()
  // Each ⋯ button needs its own anchor name, or every menu would sit under the last one.
  const anchor = `--${id}`

  return (
    // Not interactive itself: it only keeps clicks on the buttons and menu from reaching the row.
    <div
      className={styles.root}
      onClick={(event) => {
        event.stopPropagation()
      }}
    >
      {/* ponytail: UI only. Edit and the menu items do nothing yet; wire them to the edit panel and actions API. */}
      <Button variant="secondary" size="sm" aria-label={`Edit ${user.name}`}>
        Edit
      </Button>
      <Button
        variant="icon"
        size="sm"
        popoverTarget={id}
        aria-label={`More actions for ${user.name}`}
        style={{ anchorName: anchor }}
      >
        <Ellipsis className={styles.moreIcon} />
      </Button>
      <ActionsMenu id={id} anchor={anchor} user={user} />
    </div>
  )
}

// The ⋯ menu itself: a native popover under its button, closed by Esc, an outside click or a pick.
function ActionsMenu({ id, anchor, user }: ActionsMenuProps) {
  return (
    <Popover
      id={id}
      anchor={anchor}
      variant="menu"
      role="group"
      aria-label={`Actions for ${user.name}`}
    >
      {STATUS_ACTIONS[user.status].map((action) => {
        const { label, Icon } = ACTION_UI[action]
        const isDelete = action === 'delete'
        const isDangerIcon = isDelete || action === 'ban'
        return (
          <Fragment key={action}>
            {isDelete ? <hr className={styles.divider} /> : null}
            <button
              type="button"
              popoverTarget={id}
              popoverTargetAction="hide"
              className={cx(styles.item, isDelete ? styles.itemDanger : styles.itemNormal)}
            >
              <Icon
                className={cx(styles.icon, isDangerIcon ? styles.iconDanger : styles.iconNormal)}
              />
              {label}
            </button>
          </Fragment>
        )
      })}
      <div className={styles.status}>Status: {USER_STATUSES[user.status].label}</div>
    </Popover>
  )
}
