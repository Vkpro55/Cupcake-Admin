import { cx } from '@/utils/class-names'
import type { PanelProps } from './panel.types'

const HEADER_CLASSES: Record<NonNullable<PanelProps['headerLayout']>, string> = {
  stack: 'flex flex-col gap-3 py-3.5',
  bar: 'flex flex-wrap items-center justify-between gap-2.5 py-3',
}

const FOOTER_CLASSES: Record<NonNullable<PanelProps['footerTone']>, string> = {
  plain: '',
  note: 'border-t border-line-subtle bg-surface-subtle text-sm text-fg-muted',
}

/**
 * A white card with a header strip, a body and an optional footer strip.
 * @param aria-label - names the <section> for screen readers.
 * @param header - goes in the top strip, laid out by headerLayout.
 * @param children - the body, edge to edge (tables run to the card's border).
 * @param footer - goes in the bottom strip; undefined renders no strip.
 * @returns a <section>; never null.
 * Gotcha: the header and footer strips add the side padding; their content must not add more.
 */
export function Panel({
  'aria-label': ariaLabel,
  header,
  headerLayout = 'stack',
  children,
  footer,
  footerTone = 'plain',
}: PanelProps) {
  return (
    <section
      aria-label={ariaLabel}
      className="flex min-w-0 flex-col rounded-md border border-line bg-surface"
    >
      <div className={cx('border-b border-line-subtle px-4.5', HEADER_CLASSES[headerLayout])}>
        {header}
      </div>
      {children}
      {footer === undefined ? null : (
        <div className={cx('px-4.5 py-3', FOOTER_CLASSES[footerTone])}>{footer}</div>
      )}
    </section>
  )
}
