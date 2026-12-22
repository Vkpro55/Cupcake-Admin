/**
 * Does: joins class names with one space, skipping false, null, undefined and ''.
 * Output: '' when nothing is left.
 * Gotcha: doesn't merge or dedupe; the CSS order decides which rule wins.
 */
export function cx(...names: (string | false | null | undefined)[]): string {
  return names.filter(Boolean).join(' ')
}

/**
 * Does: returns its argument unchanged. It exists only so prettier-plugin-tailwindcss sorts the
 *   class strings inside it (listed in `tailwindFunctions` in .prettierrc).
 * Gotcha: only the formatter sorts. Renaming tw means updating `tailwindFunctions` too.
 */
export function tw<T>(classes: T): T {
  return classes
}
