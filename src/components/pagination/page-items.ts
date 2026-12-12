export type PageItem = { type: 'page'; page: number } | { type: 'gap'; key: string }

// The pages that always show, sorted, each once. `total` is a whole number of 2 or more.
function keptPages(total: number, current: number): number[] {
  const at = Math.min(Math.max(Math.trunc(current) || 1, 1), total)
  return [...new Set([1, 2, 3, at - 1, at, at + 1, total - 1, total])]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b)
}

// What goes between two kept pages: nothing, the one hidden page, or a gap.
function holeBetween(before: number, page: number, fillSingleGap: boolean): PageItem[] {
  const hidden = page - before - 1
  if (hidden === 0) return []
  if (hidden === 1 && fillSingleGap) return [{ type: 'page', page: before + 1 }]
  return [{ type: 'gap', key: `gap-after-${String(before)}` }]
}

/**
 * What a pagination bar shows: pages 1–3, the last 2, and the current page with its neighbours.
 * Every hole between kept pages becomes one gap ("…").
 * @param total - number of pages. Below 2, or not a whole number, gives [] (no bar).
 * @param current - the page you're on. Out of range or NaN is clamped into 1..total.
 * @param options.fillSingleGap - when a hole is exactly one page, show that page instead of a
 *   gap (default false: 12 pages on page 6 gives 1 2 3 … 5 6 7 … 11 12).
 * @returns pages in ascending order with gaps between; never throws.
 * Gotcha: a gap's key names the page before it (`gap-after-3`), so the left gap keeps its key
 * while the current page moves; never use the index as a React key.
 */
export function getPageItems(
  total: number,
  current: number,
  { fillSingleGap = false }: { fillSingleGap?: boolean } = {},
): PageItem[] {
  if (!Number.isInteger(total) || total < 2) return []
  const kept = keptPages(total, current)
  // Page 1 is always kept, so the first page compares with 0 and gets no hole.
  return kept.flatMap((page, i): PageItem[] => [
    ...holeBetween(kept[i - 1] ?? 0, page, fillSingleGap),
    { type: 'page', page },
  ])
}
