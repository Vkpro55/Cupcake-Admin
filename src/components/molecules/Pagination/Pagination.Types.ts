export interface PaginationProps {
  /** Number of pages. Below 2, nothing renders. */
  total: number
  /** The page you're on, 1..total. */
  current: number
  /** Gets the page to go to. Never called with the current page. */
  onPageChange: (page: number) => void
}
