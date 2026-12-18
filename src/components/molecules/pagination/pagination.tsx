import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getPageItems } from './page-items'

interface PaginationProps {
  total: number
  current: number
  onPageChange: (page: number) => void
}

const BUTTON =
  'inline-flex h-control-md min-w-control-md items-center justify-center rounded-sm border border-line-input bg-surface px-2 text-sm font-medium text-fg enabled:hover:border-line-strong disabled:opacity-50'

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
      className={`${BUTTON} aria-[current=page]:border-accent-line aria-[current=page]:bg-accent-subtle aria-[current=page]:text-accent-fg`}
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
    <nav aria-label="Pagination" className="tabular flex items-center justify-end gap-1">
      <button
        type="button"
        aria-label="Previous page"
        disabled={current <= 1}
        onClick={() => {
          onPageChange(current - 1)
        }}
        className={BUTTON}
      >
        <ChevronLeft className="size-4" />
      </button>
      {items.map((item) =>
        item.type === 'gap' ? (
          <span
            key={item.key}
            aria-hidden="true"
            className="w-control-xs text-center text-fg-muted"
          >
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
        className={BUTTON}
      >
        <ChevronRight className="size-4" />
      </button>
    </nav>
  )
}
