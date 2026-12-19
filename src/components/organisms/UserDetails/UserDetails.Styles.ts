// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'

export const styles = tw({
  root: 'h-75 overflow-x-hidden overflow-y-auto rounded-md border border-line bg-surface whitespace-normal',
  tiles: 'grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] border-b border-line-subtle',
  sections: 'grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))]',
  profile: 'border-r border-line-subtle px-5 py-4',
  account: 'px-5 py-4',
  sectionTitle: 'mb-1 text-2xs font-semibold tracking-wider text-fg-muted uppercase',
  field: 'grid grid-cols-[140px_minmax(0,1fr)] gap-3 border-b border-line-subtle py-2.25 text-sm',
  fieldLabel: 'text-fg-muted',
  fieldValue: 'text-fg',
  tile: 'flex flex-col gap-1 border-r border-line-subtle px-5 py-4',
  tileLabel: 'flex items-center gap-1.5 text-sm text-fg-secondary',
  warningDot: 'size-1.5 rounded-full bg-warning-fg',
  value: 'tabular text-3xl font-semibold tracking-tight',
  valueNormal: 'text-fg',
  valueWarning: 'text-warning-fg',
  note: 'text-xs',
  noteNormal: 'text-fg-muted',
  noteWarning: 'text-warning-fg',
})
