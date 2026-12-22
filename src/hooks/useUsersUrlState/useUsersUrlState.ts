import { useSearchParams } from 'react-router'
import type { UserFilters } from '@/types'
import { filtersToParams, parseFilters, parsePage } from '@/utils/UsersUrl'

/**
 * Does: reads and writes the users page's state that lives in the URL: the applied filters and
 *   the page, e.g. ?plan=Gold&city=Mumbai&city=Pune&ageMin=20&ageMax=30&page=2.
 * Output:
 *   filters: a missing, unknown or out-of-range value means "Any"; never throws.
 *   page: 1 or more; missing or not a whole number means 1. Not capped at the last page.
 *   filtersQuery: the filters alone as a query string; changes with the filters, not the page.
 *   setFilters(filters): navigates to a URL holding them, as a new history entry (Back undoes it).
 *   setPage(page): same, keeping the filters; page 1 leaves `page` out of the URL.
 * Gotcha: setFilters writes the whole query string, so it drops `page`: new filters start on
 *   page 1 in the same navigation. Merge into it once search joins the URL.
 */
export function useUsersUrlState() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = parseFilters(searchParams)
  return {
    filters,
    page: parsePage(searchParams.get('page')),
    filtersQuery: filtersToParams(filters).toString(),
    setFilters: (next: UserFilters) => {
      setSearchParams(filtersToParams(next))
    },
    setPage: (page: number) => {
      setSearchParams((params) => {
        if (page === 1) params.delete('page')
        else params.set('page', String(page))
        return params
      })
    },
  }
}
