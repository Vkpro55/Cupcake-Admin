/**
 * Layer: tests
 * Purpose: unit tests for PageItems
 * Used by: pnpm test
 * TODO: none
 */

import { deepStrictEqual } from 'node:assert/strict'
import { test } from 'node:test'
import { getPageItems } from './PageItems.Utils.ts'

// Items as text, e.g. "1 2 3 … 11 12", so each case reads like the spec table.
function bar(total: number, current: number, fillSingleGap: boolean): string {
  return getPageItems(total, current, { fillSingleGap })
    .map((item) => (item.type === 'gap' ? '…' : String(item.page)))
    .join(' ')
}

const CASES: [total: number, current: number, expected: string, fillSingleGap?: boolean][] = [
  [0, 1, ''],
  [1, 1, ''],
  [3, 2, '1 2 3'],
  [4, 2, '1 2 3 4'],
  [5, 5, '1 2 3 4 5'],
  [6, 1, '1 2 3 … 5 6'],
  [7, 4, '1 2 3 4 5 6 7'],
  [12, 1, '1 2 3 … 11 12'],
  [12, 2, '1 2 3 … 11 12'],
  [12, 3, '1 2 3 4 … 11 12'],
  [12, 4, '1 2 3 4 5 … 11 12'],
  [12, 5, '1 2 3 4 5 6 … 11 12'],
  [12, 6, '1 2 3 … 5 6 7 … 11 12'],
  [12, 7, '1 2 3 … 6 7 8 … 11 12'],
  [12, 9, '1 2 3 … 8 9 10 11 12'],
  [12, 11, '1 2 3 … 10 11 12'],
  [12, 12, '1 2 3 … 11 12'],
  [12, 6, '1 2 3 4 5 6 7 … 11 12', true],
  [12, 8, '1 2 3 … 7 8 9 10 11 12', true],
  // Bad input is clamped, not trusted.
  [12, 99, '1 2 3 … 11 12'],
  [12, -4, '1 2 3 … 11 12'],
  [12, Number.NaN, '1 2 3 … 11 12'],
  [2.5, 1, ''],
]

for (const [total, current, expected, fill = false] of CASES) {
  void test(`${String(total)} pages, on ${String(current)}${fill ? ', fillSingleGap' : ''}`, () => {
    deepStrictEqual(bar(total, current, fill), expected)
  })
}

void test('the two gaps have different keys', () => {
  const keys = getPageItems(12, 6).flatMap((item) => (item.type === 'gap' ? [item.key] : []))
  deepStrictEqual(keys, ['gap-after-3', 'gap-after-7'])
})
