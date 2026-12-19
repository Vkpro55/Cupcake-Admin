export interface PaginationProps {
  total: number
  current: number
  onPageChange: (page: number) => void
}
