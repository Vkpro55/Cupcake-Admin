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
 * The users filters held in a URL query, e.g. ?plan=Gold&city=Mumbai&city=Pune&ageMin=20&ageMax=30.
 * @param params - the URL's search params; untrusted text.
 * @returns a full filter set, never throws. A missing, unknown or out-of-range value means "Any"
 *   (null, [] or a null age end). Cities come back in option order, without repeats.
 * Gotcha: the URL holds no age mode. One age the Exact list offers (min = max, 19 or more) reopens
 *   as Exact; anything else as Range. An age min above max drops the whole age filter.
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
 * The page number held in a URL query's `page` value.
 * @param raw - the `page` value, or null when it's missing.
 * @returns a whole number, 1 or more; missing or anything else means 1. Never throws.
 * Gotcha: not capped at the last page; the caller clamps it once the total is known.
 */
export function parsePage(raw: string | null): number {
  const page = Number(raw)
  return Number.isInteger(page) && page >= 1 ? page : 1
}

/**
 * The URL query for a filter set; parseFilters reads it back.
 * @param filters - the filters to write.
 * @returns new params in a fixed order (plan, city…, ageMin, ageMax, gender); an "Any" value is left
 *   out, so the empty filters give an empty query.
 * Gotcha: the age mode is not written, so a Range of one age (e.g. 25–25) reads back as Exact.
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
