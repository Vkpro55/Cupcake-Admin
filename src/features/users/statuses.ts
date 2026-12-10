export const STATUSES = [
  { id: 'all', label: 'All Users' },
  { id: 'active', label: 'Active' },
  { id: 'inactive', label: 'Inactive' },
  { id: 'pending', label: 'Pending' },
]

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

export type UserAction = 'clearFlag' | 'unsuspend' | 'unban' | 'suspend' | 'ban' | 'delete'

// What an admin may do to a user in each status: safe actions first, Delete last.
export const STATUS_ACTIONS: Record<UserStatus, readonly UserAction[]> = {
  active: ['suspend', 'ban', 'delete'],
  pending: ['suspend', 'ban', 'delete'],
  flagged: ['clearFlag', 'suspend', 'ban', 'delete'],
  suspended: ['unsuspend', 'ban', 'delete'],
  banned: ['unban', 'delete'],
}
