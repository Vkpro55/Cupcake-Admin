import { Fragment, useId } from 'react'
import { Button, Icon, type IconName } from '@/components/atoms'
import { Popover } from '@/components/molecules'
import { cx } from '@/utils/ClassNames'
import type { UserAction } from '@/types'
import { STATUS_ACTIONS, USER_STATUSES } from '@/utils/UserStatus'
import { styles } from './RowActions.Styles'
import type { ActionsMenuProps, RowActionsProps } from './RowActions.Types'

const ACTION_UI: Record<UserAction, { label: string; icon: IconName }> = {
  clearFlag: { label: 'Clear flag', icon: 'check' },
  unsuspend: { label: 'Unsuspend', icon: 'play' },
  unban: { label: 'Unban', icon: 'play' },
  suspend: { label: 'Suspend', icon: 'pause' },
  ban: { label: 'Ban', icon: 'ban' },
  delete: { label: 'Delete', icon: 'trash' },
}

export function RowActions({ user }: RowActionsProps) {
  const id = useId()
  const anchor = `--${id}`

  return (
    <div
      className={styles.root}
      onClick={(event) => {
        event.stopPropagation()
      }}
    >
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
        <Icon name="ellipsis" size="lg" />
      </Button>
      <ActionsMenu id={id} anchor={anchor} user={user} />
    </div>
  )
}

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
        const { label, icon } = ACTION_UI[action]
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
              <span className={isDangerIcon ? styles.iconDanger : styles.iconNormal}>
                <Icon name={icon} size="lg" />
              </span>
              {label}
            </button>
          </Fragment>
        )
      })}
      <div className={styles.status}>Status: {USER_STATUSES[user.status].label}</div>
    </Popover>
  )
}
