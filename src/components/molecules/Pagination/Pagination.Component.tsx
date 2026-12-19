/**
 * Layer: molecules > Pagination
 * Purpose: Prev, the page numbers getPageItems picks, Next
 * Used by: Users
 * TODO: hover border differs from Button secondary (code.followups.md)
 */

import { ChevronLeft, ChevronRight } from 'lucide-react'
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
      // The router pushes a history entry even for the same URL, so the current page is inert.
      onClick={() => {
        if (!isCurrent) onPageChange(page)
      }}
      className={cx(styles.button, styles.pageButton)}
    >
      {page}
    </button>
  )
}

/**
 * Prev, the pages getPageItems picks, Next. Shows what it's given; the caller owns the page.
 * @param total - number of pages; below 2 renders nothing.
 * @param current - the page you're on, 1..total.
 * @param onPageChange - called with the page to go to; never with the current page.
 * @returns a right-aligned <nav>, or null when there is one page or none.
 * Gotcha: fills its container's width so the Next arrow stays put; the caller adds padding.
 */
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
        <ChevronLeft className={styles.icon} />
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
        <ChevronRight className={styles.icon} />
      </button>
    </nav>
  )
}
