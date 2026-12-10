export const STATUSES = [
  { id: 'all', label: 'All Users' },
  { id: 'active', label: 'Active' },
  { id: 'inactive', label: 'Inactive' },
  { id: 'pending', label: 'Pending' },
]

// Full class names, not `bg-status-${id}`: Tailwind only generates classes it finds written out.
export const USER_STATUSES = [
  { id: 'active', label: 'Active', dotClass: 'bg-status-active' },
  { id: 'pending', label: 'Pending verification', dotClass: 'bg-status-pending' },
  { id: 'flagged', label: 'Flagged', dotClass: 'bg-status-flagged' },
  { id: 'suspended', label: 'Suspended', dotClass: 'bg-status-suspended' },
  { id: 'banned', label: 'Banned', dotClass: 'bg-status-banned' },
] as const
