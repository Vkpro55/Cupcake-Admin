import { useSearchParams } from 'react-router'
import {
  AGE_TO,
  CITIES,
  EMPTY_FILTERS,
  EXACT_FROM,
  GENDERS,
  PLANS,
  RANGE_FROM,
  type AgeFilter,
  type UserFilters,
} from '../filters'

function knownOption<T extends string>(options: readonly T[], raw: string | null): T | null {
  return options.find((option) => option === raw) ?? null
}

function parseAge(raw: string | null): number | null {
  if (raw === null) return null
  const age = Number(raw)
  return Number.isInteger(age) && age >= RANGE_FROM && age <= AGE_TO ? age : null
}

function parseAgeFilter(params: URLSearchParams): AgeFilter {
  const min = parseAge(params.get('ageMin'))
  const max = parseAge(params.get('ageMax'))
  // min above max matches no one, so treat it as no age filter.
  if (min !== null && max !== null && min > max) return EMPTY_FILTERS.age
  // The URL keeps only min and max; one age that the Exact list offers reopens as Exact.
  const isExact = min === max && (min === null || min >= EXACT_FROM)
  return { mode: isExact ? 'exact' : 'range', min, max }
}

function parseFilters(params: URLSearchParams): UserFilters {
  const cities = params.getAll('city')
  return {
    plan: knownOption(PLANS, params.get('plan')),
    gender: knownOption(GENDERS, params.get('gender')),
    // Filter the options, not the URL: drops unknown cities and repeats, and keeps option order,
    // which isSameFilter relies on.
    city: CITIES.filter((city) => cities.includes(city)),
    age: parseAgeFilter(params),
  }
}

function filtersToParams({ plan, city, age, gender }: UserFilters): URLSearchParams {
  const params = new URLSearchParams()
  if (plan !== null) params.set('plan', plan)
  for (const name of city) params.append('city', name)
  if (age.min !== null) params.set('ageMin', String(age.min))
  if (age.max !== null) params.set('ageMax', String(age.max))
  if (gender !== null) params.set('gender', gender)
  return params
}

/**
 * The users page's state that lives in the URL. Today that is only the applied filters,
 * e.g. ?plan=Gold&city=Mumbai&city=Pune&ageMin=20&ageMax=30.
 * @returns filters: read from the URL; a missing, unknown or out-of-range value means "Any", never throws.
 *   query: the raw query string, which changes exactly when the URL does.
 *   setFilters(filters): navigates to a URL holding them, as a new history entry, so Back undoes it.
 * Gotcha: setFilters writes the whole query string and drops any other param. Merge into it once
 * page or search join the URL.
 */
export function useUsersUrlState() {
  const [searchParams, setSearchParams] = useSearchParams()
  return {
    filters: parseFilters(searchParams),
    query: searchParams.toString(),
    setFilters: (filters: UserFilters) => {
      setSearchParams(filtersToParams(filters))
    },
  }
}
