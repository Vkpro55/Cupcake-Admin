/**
 * Joins CSS class names, skipping empty ones.
 * @param names - class names; false, null, undefined and '' are skipped.
 * @returns the names joined by one space; '' when none is left.
 * Gotcha: it does not merge or dedupe; the CSS order decides which rule wins.
 */
export function cx(...names: (string | false | null | undefined)[]): string {
  return names.filter(Boolean).join(' ')
}

/**
 * Returns its argument unchanged. It exists only so prettier-plugin-tailwindcss sorts the class
 * strings inside it (it is listed in `tailwindFunctions` in .prettierrc).
 * @param classes - a styles object, or any value; nested string values get sorted on format.
 * @returns the same value, with the same type; never copies it.
 * Gotcha: only the formatter sorts. Renaming tw means updating `tailwindFunctions` too.
 */
export function tw<T>(classes: T): T {
  return classes
}
