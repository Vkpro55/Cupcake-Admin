import { cx } from '@/utils/ClassNames'
import { styles } from './Panel.Styles'
import type { PanelProps } from './Panel.Types'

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
