/**
 * Joins CSS class names, skipping empty ones.
 * @param names - class names; false, null, undefined and '' are skipped.
 * @returns the names joined by one space; '' when none is left.
 * Gotcha: it does not merge or dedupe; the CSS order decides which rule wins.
 */
export function cx(...names: (string | false | null | undefined)[]): string {
  return names.filter(Boolean).join(' ')
}
