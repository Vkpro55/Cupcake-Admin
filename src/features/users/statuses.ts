// Keyed by status so a row can look one up; the key's order is the legend's order.
// Full class names, not `bg-status-${id}`: Tailwind only generates classes it finds written out.
export const USER_STATUSES = {
  active: { label: 'Active', dotClass: 'bg-status-active' },
  pending: { label: 'Pending verification', dotClass: 'bg-status-pending' },
  flagged: { label: 'Flagged', dotClass: 'bg-status-flagged' },
  suspended: { label: 'Suspended', dotClass: 'bg-status-suspended' },
  banned: { label: 'Banned', dotClass: 'bg-status-banned' },
} as const

export type UserStatus = keyof typeof USER_STATUSES

// Shorter than the legend's labels, so the tab bar fits. A Record, so adding a status to
// USER_STATUSES is a type error here until it has a tab too. Keep the legend's order.
const TAB_LABELS: Record<UserStatus, string> = {
  active: 'Active',
  pending: 'Pending',
  flagged: 'Flagged',
  suspended: 'Suspended',
  banned: 'Banned',
}

// "All" plus one tab per status.
export const STATUS_TABS = [
  { id: 'all', label: 'All Users' },
  ...Object.entries(TAB_LABELS).map(([id, label]) => ({ id, label })),
]

export type UserAction = 'clearFlag' | 'unsuspend' | 'unban' | 'suspend' | 'ban' | 'delete'

// What an admin may do to a user in each status: safe actions first, Delete last.
export const STATUS_ACTIONS: Record<UserStatus, readonly UserAction[]> = {
  active: ['suspend', 'ban', 'delete'],
  pending: ['suspend', 'ban', 'delete'],
  flagged: ['clearFlag', 'suspend', 'ban', 'delete'],
  suspended: ['unsuspend', 'ban', 'delete'],
  banned: ['unban', 'delete'],
}
