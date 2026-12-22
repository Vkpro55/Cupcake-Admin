import { tw } from '@/utils/ClassNames'

export const styles = tw({
  // focus-visible:outline-*: a table row doesn't paint the global box-shadow focus ring, so it gets
  //   an outline, drawn 2px inside its edge (-outline-offset-2) so the table's scroll box doesn't clip it.
  row: 'cursor-pointer text-fg-secondary hover:bg-surface-subtle focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus',
  detailsRow: 'bg-accent-faint',
  detailsCell: 'border-b border-line-subtle px-4.5 pb-4',
  cell: 'border-b border-line-subtle px-3 py-2.5 whitespace-nowrap',
  cellFirst: 'pl-4.5',
  // tabular: our utility (globals.css): every digit the same width, so numbers line up in a column.
  tabular: 'tabular',
  number: 'tabular text-right',
  matches: 'text-fg',
  reports: 'font-semibold text-warning-fg',
  noReports: 'text-fg-muted',
  actionsCell: 'border-b border-line-subtle pr-4.5 text-right whitespace-nowrap',
  user: 'flex items-center gap-2.5',
  name: 'flex items-center gap-1.25 font-medium text-fg',
  verified: 'text-primary',
})
