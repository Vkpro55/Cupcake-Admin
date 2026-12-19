/**
 * Layer: tests
 * Purpose: unit tests for UsersUrl
 * Used by: pnpm test
 * TODO: none
 */

import { deepStrictEqual, strictEqual } from 'node:assert/strict'
import { test } from 'node:test'
import type { AgeFilter, UserFilters } from '../../types/user.types.ts'
import { EMPTY_FILTERS } from '../UserFilters/UserFilters.Config.ts'
import { filtersToParams, parseFilters, parsePage } from './UsersUrl.Utils.ts'

// A filter set: EMPTY_FILTERS with the given fields changed, e.g. filters({ plan: 'Gold' }).
function filters(changes: Partial<UserFilters>): UserFilters {
  return { ...EMPTY_FILTERS, ...changes }
}

// An age filter; mode defaults to 'exact'.
function age(
  min: number | null,
  max: number | null,
  mode: AgeFilter['mode'] = 'exact',
): Partial<UserFilters> {
  return { age: { mode, min, max } }
}

const PARSE_CASES: [query: string, expected: UserFilters][] = [
  ['', EMPTY_FILTERS],
  ['plan=Gold', filters({ plan: 'Gold' })],
  ['plan=Platinum', EMPTY_FILTERS],
  ['plan=gold', EMPTY_FILTERS],
  ['gender=Non-binary', filters({ gender: 'Non-binary' })],
  // Option order, not URL order; repeats and unknown cities dropped.
  ['city=Pune&city=Mumbai', filters({ city: ['Mumbai', 'Pune'] })],
  ['city=Goa&city=Goa', filters({ city: ['Goa'] })],
  ['city=Paris', EMPTY_FILTERS],
  // The reopen rule: one age the Exact list offers reopens as Exact, anything else as Range.
  ['ageMin=25&ageMax=25', filters(age(25, 25))],
  ['ageMin=18&ageMax=18', filters(age(18, 18, 'range'))],
  ['ageMin=25&ageMax=31', filters(age(25, 31, 'range'))],
  ['ageMin=25', filters(age(25, null, 'range'))],
  ['ageMax=30', filters(age(null, 30, 'range'))],
  // No age params: Exact with both ends null.
  ['gender=Male', filters({ gender: 'Male', ...age(null, null) })],
  // Out of range or not a whole number: null on that end only.
  ['ageMin=17&ageMax=30', filters(age(null, 30, 'range'))],
  ['ageMin=25&ageMax=100', filters(age(25, null, 'range'))],
  ['ageMin=25.5&ageMax=30', filters(age(null, 30, 'range'))],
  ['ageMin=abc&ageMax=30', filters(age(null, 30, 'range'))],
  ['ageMin=&ageMax=30', filters(age(null, 30, 'range'))],
  // Min above max matches no one: no age filter.
  ['ageMin=40&ageMax=30', EMPTY_FILTERS],
]

for (const [query, expected] of PARSE_CASES) {
  void test(`parseFilters: "${query}"`, () => {
    deepStrictEqual(parseFilters(new URLSearchParams(query)), expected)
  })
}

const PAGE_CASES: [raw: string | null, expected: number][] = [
  [null, 1],
  ['2', 2],
  ['0', 1],
  ['-3', 1],
  ['2.5', 1],
  ['abc', 1],
  ['', 1],
  // Not capped at the last page.
  ['999', 999],
]

for (const [raw, expected] of PAGE_CASES) {
  void test(`parsePage: ${raw === null ? 'null' : `"${raw}"`}`, () => {
    strictEqual(parsePage(raw), expected)
  })
}

void test('filtersToParams: empty filters give an empty query', () => {
  strictEqual(filtersToParams(EMPTY_FILTERS).toString(), '')
})

void test('filtersToParams: every filter, in the fixed order', () => {
  const set = filters({
    plan: 'Gold',
    city: ['Mumbai', 'Pune'],
    gender: 'Female',
    ...age(20, 30, 'range'),
  })
  strictEqual(
    filtersToParams(set).toString(),
    'plan=Gold&city=Mumbai&city=Pune&ageMin=20&ageMax=30&gender=Female',
  )
})

const ROUND_TRIP_CASES: [name: string, set: UserFilters, expected: UserFilters][] = [
  [
    'exact 25',
    filters({ plan: 'Gold', city: ['Goa'], ...age(25, 25) }),
    filters({ plan: 'Gold', city: ['Goa'], ...age(25, 25) }),
  ],
  [
    'range 25–31',
    filters({ gender: 'Male', ...age(25, 31, 'range') }),
    filters({ gender: 'Male', ...age(25, 31, 'range') }),
  ],
  // The mode isn't in the URL: a Range of one age the Exact list offers comes back as Exact.
  ['range 25–25 comes back exact', filters(age(25, 25, 'range')), filters(age(25, 25))],
]

for (const [name, set, expected] of ROUND_TRIP_CASES) {
  void test(`round trip: ${name}`, () => {
    deepStrictEqual(parseFilters(filtersToParams(set)), expected)
  })
}
