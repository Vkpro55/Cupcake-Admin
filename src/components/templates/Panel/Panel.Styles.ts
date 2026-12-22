import { tw } from '@/utils/ClassNames'
import type { PanelProps } from './Panel.Types'

export const styles = tw({
  // min-w-0: lets the panel shrink inside its flex parent, so wide content scrolls instead of stretching it.
  root: 'flex min-w-0 flex-col rounded-md border border-line bg-surface',
  header: 'border-b border-line-subtle px-4.5',
  headerLayout: {
    stack: 'flex flex-col gap-3 py-3.5',
    bar: 'flex flex-wrap items-center justify-between gap-2.5 py-3',
  } satisfies Record<NonNullable<PanelProps['headerLayout']>, string>,
  footer: 'px-4.5 py-3',
  footerTone: {
    plain: '',
    note: 'border-t border-line-subtle bg-surface-subtle text-sm text-fg-muted',
  } satisfies Record<NonNullable<PanelProps['footerTone']>, string>,
})
