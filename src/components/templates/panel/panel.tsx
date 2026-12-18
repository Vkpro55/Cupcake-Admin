import { cx } from '@/utils/class-names'
import { styles } from './panel.styles'
import type { PanelProps } from './panel.types'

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
    <section aria-label={ariaLabel} className={styles.root}>
      <div className={cx(styles.header, styles.headerLayout[headerLayout])}>{header}</div>
      {children}
      {footer === undefined ? null : (
        <div className={cx(styles.footer, styles.footerTone[footerTone])}>{footer}</div>
      )}
    </section>
  )
}
