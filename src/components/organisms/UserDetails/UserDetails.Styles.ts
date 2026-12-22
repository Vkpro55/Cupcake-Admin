import { tw } from '@/utils/ClassNames'

export const styles = tw({
  // h-75 + overflow-y-auto: a fixed 300px box; longer content scrolls inside it.
  // whitespace-normal: text wraps, even if a parent sets nowrap.
  root: 'h-75 overflow-x-hidden overflow-y-auto rounded-md border border-line bg-surface whitespace-normal',
  // grid-cols-tiles: our template (spacing.css): as many 200px+ tiles per row as fit.
  tiles: 'grid grid-cols-tiles border-b border-line-subtle',
  // grid-cols-sections: our template: the two sections side by side, stacked when narrower than 360px each.
  sections: 'grid grid-cols-sections',
  profile: 'border-r border-line-subtle px-5 py-4',
  account: 'px-5 py-4',
  sectionTitle: 'mb-1 text-2xs font-semibold tracking-wider text-fg-muted uppercase',
  // grid-cols-field: our template: a 140px label column, the value takes the rest.
  field: 'grid grid-cols-field gap-3 border-b border-line-subtle py-2.25 text-sm',
  fieldLabel: 'text-fg-muted',
  fieldValue: 'text-fg',
  tile: 'flex flex-col gap-1 border-r border-line-subtle px-5 py-4',
  tileLabel: 'flex items-center gap-1.5 text-sm text-fg-secondary',
  warningDot: 'size-1.5 rounded-full bg-warning-fg',
  // tabular: our utility (globals.css): every digit the same width, so numbers line up.
  value: 'tabular text-3xl font-semibold tracking-tight',
  valueNormal: 'text-fg',
  valueWarning: 'text-warning-fg',
  note: 'text-xs',
  noteNormal: 'text-fg-muted',
  noteWarning: 'text-warning-fg',
})
