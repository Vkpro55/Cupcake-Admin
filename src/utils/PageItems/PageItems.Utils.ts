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
 * Does: picks what a pagination bar shows: pages 1–3, the last 2, and the current page ± 1,
 *   with one "…" for each hole between them.
 * Input:
 *   total: below 2 or not a whole number → [] (no bar).
 *   current: out of range or NaN → clamped into 1..total.
 *   fillSingleGap: a hole of exactly one page shows that page instead of "…". Default false.
 * Output: items in page order; never throws. (12, 6) → 1 2 3 … 5 6 7 … 11 12.
 * Gotcha: a gap's key names the page before it (`gap-after-3`), so it stays the same while
 *   the current page moves. Key items by `page` / `key`, never by index.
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
