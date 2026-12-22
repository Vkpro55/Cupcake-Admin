import type { AgeFilter, UserFilters } from '../../types/user.types.ts'
import {
  AGE_TO,
  CITIES,
  EMPTY_FILTERS,
  EXACT_FROM,
  GENDERS,
  PLANS,
  RANGE_FROM,
} from '../UserFilters/UserFilters.Config.ts'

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

/**
 * Does: reads the users filters from a URL query,
 *   e.g. ?plan=Gold&city=Mumbai&city=Pune&ageMin=20&ageMax=30.
 * Input: untrusted text; a missing, unknown or out-of-range value means "Any".
 * Output: a full filter set; never throws. Cities come back in option order, without repeats.
 * Gotcha: the URL holds no age mode. One age the Exact list offers (min = max, 19 or more) reopens
 *   as Exact, anything else as Range. An age min above max drops the whole age filter.
 */
export function parseFilters(params: URLSearchParams): UserFilters {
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

/**
 * Does: reads the page number from a URL query's `page` value.
 * Input: null when `page` is missing. Missing, or anything but a whole number ≥ 1, means 1.
 * Output: a whole number ≥ 1; never throws.
 * Gotcha: not capped at the last page; the caller clamps it once the total is known.
 */
export function parsePage(raw: string | null): number {
  const page = Number(raw)
  return Number.isInteger(page) && page >= 1 ? page : 1
}

/**
 * Does: writes a filter set as a URL query; parseFilters reads it back.
 * Output: new params in a fixed order (plan, city…, ageMin, ageMax, gender). "Any" values are
 *   left out, so empty filters give an empty query.
 * Gotcha: the age mode isn't written, so a Range of one age (25–25) reads back as Exact.
 */
export function filtersToParams({ plan, city, age, gender }: UserFilters): URLSearchParams {
  const params = new URLSearchParams()
  if (plan !== null) params.set('plan', plan)
  for (const name of city) params.append('city', name)
  if (age.min !== null) params.set('ageMin', String(age.min))
  if (age.max !== null) params.set('ageMax', String(age.max))
  if (gender !== null) params.set('gender', gender)
  return params
}
