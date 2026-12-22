import { Icon } from '@/components/atoms'
import { cx } from '@/utils/ClassNames'
import { getPageItems } from '@/utils/PageItems'
import { styles } from './Pagination.Styles'
import type { PaginationProps } from './Pagination.Types'

function PageButton({
  page,
  isCurrent,
  onPageChange,
}: {
  page: number
  isCurrent: boolean
  onPageChange: (page: number) => void
}) {
  return (
    <button
      type="button"
      aria-label={`Page ${String(page)}`}
      aria-current={isCurrent ? 'page' : undefined}
      onClick={() => {
        if (!isCurrent) onPageChange(page)
      }}
      className={cx(styles.button, styles.pageButton)}
    >
      {page}
    </button>
  )
}

export function Pagination({ total, current, onPageChange }: PaginationProps) {
  const items = getPageItems(total, current)
  if (items.length === 0) return null

  return (
    <nav aria-label="Pagination" className={styles.root}>
      <button
        type="button"
        aria-label="Previous page"
        disabled={current <= 1}
        onClick={() => {
          onPageChange(current - 1)
        }}
        className={styles.button}
      >
        <Icon name="chevronLeft" size="lg" />
      </button>
      {items.map((item) =>
        item.type === 'gap' ? (
          <span key={item.key} aria-hidden="true" className={styles.gap}>
            …
          </span>
        ) : (
          <PageButton
            key={item.page}
            page={item.page}
            isCurrent={item.page === current}
            onPageChange={onPageChange}
          />
        ),
      )}
      <button
        type="button"
        aria-label="Next page"
        disabled={current >= total}
        onClick={() => {
          onPageChange(current + 1)
        }}
        className={styles.button}
      >
        <Icon name="chevronRight" size="lg" />
      </button>
    </nav>
  )
}
