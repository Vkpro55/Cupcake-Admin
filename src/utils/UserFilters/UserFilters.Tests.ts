/**
 * Layer: tests
 * Purpose: unit tests for UserFilters
 * Used by: pnpm test
 * TODO: none
 */

import { strictEqual } from 'node:assert/strict'
import { test } from 'node:test'
import type {
  AgeFilter,
  FilterButtonState,
  FilterKey,
  UserFilters,
} from '../../types/user.types.ts'
import { EMPTY_FILTERS } from './UserFilters.Config.ts'
import { filterButtonState, filterLabel, isSameFilter } from './UserFilters.Utils.ts'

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

const LABEL_CASES: [name: string, set: UserFilters, key: FilterKey, expected: string][] = [
  ['empty plan', filters({}), 'plan', 'Plan'],
  ['empty city', filters({}), 'city', 'City'],
  ['empty age', filters({}), 'age', 'Age'],
  ['empty gender', filters({}), 'gender', 'Gender'],
  ['plan Gold', filters({ plan: 'Gold' }), 'plan', 'Plan: Gold'],
  ['gender Non-binary', filters({ gender: 'Non-binary' }), 'gender', 'Gender: Non-binary'],
  ['one city', filters({ city: ['Mumbai'] }), 'city', 'City: Mumbai'],
  ['three cities', filters({ city: ['Mumbai', 'Pune', 'Goa'] }), 'city', 'City: Mumbai +2'],
  ['age 25 to 25', filters(age(25, 25)), 'age', 'Age: 25'],
  ['age 25 to 31', filters(age(25, 31)), 'age', 'Age: 25–31'],
  ['age min only', filters(age(25, null)), 'age', 'Age: 25+'],
  ['age max only', filters(age(null, 30)), 'age', 'Age: up to 30'],
  ['age both null, range mode', filters(age(null, null, 'range')), 'age', 'Age'],
]

for (const [name, set, key, expected] of LABEL_CASES) {
  void test(`filterLabel: ${name}`, () => {
    strictEqual(filterLabel(set, key), expected)
  })
}

const SAME_CASES: [
  name: string,
  a: UserFilters,
  b: UserFilters,
  key: FilterKey,
  expected: boolean,
][] = [
  ['same plan', filters({ plan: 'Gold' }), filters({ plan: 'Gold' }), 'plan', true],
  ['different plan', filters({ plan: 'Gold' }), filters({ plan: 'Plus' }), 'plan', false],
  ['plan null vs value', filters({}), filters({ plan: 'Gold' }), 'plan', false],
  ['same gender', filters({ gender: 'Male' }), filters({ gender: 'Male' }), 'gender', true],
  ['different gender', filters({ gender: 'Male' }), filters({ gender: 'Female' }), 'gender', false],
  ['gender null vs value', filters({ gender: 'Male' }), filters({}), 'gender', false],
  [
    'same cities, same order',
    filters({ city: ['Mumbai', 'Pune'] }),
    filters({ city: ['Mumbai', 'Pune'] }),
    'city',
    true,
  ],
  // The documented gotcha: city compares in order.
  [
    'same cities, other order',
    filters({ city: ['Mumbai', 'Pune'] }),
    filters({ city: ['Pune', 'Mumbai'] }),
    'city',
    false,
  ],
  [
    'cities of different length',
    filters({ city: ['Mumbai'] }),
    filters({ city: ['Mumbai', 'Pune'] }),
    'city',
    false,
  ],
  ['age, only mode differs', filters(age(25, 31)), filters(age(25, 31, 'range')), 'age', true],
  ['age, min differs', filters(age(25, 31)), filters(age(26, 31)), 'age', false],
  ['age, max differs', filters(age(25, 31)), filters(age(25, 30)), 'age', false],
  ['compares only its key', filters({ plan: 'Gold' }), filters({ plan: 'Plus' }), 'city', true],
]

for (const [name, a, b, key, expected] of SAME_CASES) {
  void test(`isSameFilter: ${name}`, () => {
    strictEqual(isSameFilter(a, b, key), expected)
  })
}

const STATE_CASES: [
  name: string,
  draft: UserFilters,
  applied: UserFilters,
  key: FilterKey,
  expected: FilterButtonState,
][] = [
  ['both empty', filters({}), filters({}), 'plan', 'idle'],
  ['both Gold', filters({ plan: 'Gold' }), filters({ plan: 'Gold' }), 'plan', 'applied'],
  ['draft Gold, applied empty', filters({ plan: 'Gold' }), filters({}), 'plan', 'pending'],
  // Pending wins over applied.
  [
    'applied Gold, draft Plus',
    filters({ plan: 'Plus' }),
    filters({ plan: 'Gold' }),
    'plan',
    'pending',
  ],
  ['applied Gold, draft cleared', filters({}), filters({ plan: 'Gold' }), 'plan', 'pending'],
  ['age mode switched only', filters(age(null, null, 'range')), filters({}), 'age', 'idle'],
]

for (const [name, draft, applied, key, expected] of STATE_CASES) {
  void test(`filterButtonState: ${name}`, () => {
    strictEqual(filterButtonState(draft, applied, key), expected)
  })
}
