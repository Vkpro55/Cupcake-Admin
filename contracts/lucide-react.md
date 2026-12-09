# lucide-react

## ChevronDown

version: 1.87.0

**Does:** renders the "chevron down" icon as an inline `<svg>` (24×24 viewBox, `stroke="currentColor"`).

**Input:** any SVG prop plus `size`, `color`, `strokeWidth`, `absoluteStrokeWidth`. Size it with classes (`size-3`); it inherits the text colour.

**Output:** an `<svg class="lucide lucide-chevron-down …">` element.

**Gotcha:** it adds `aria-hidden="true"` by itself only when you pass no `aria-*`, `role` or `title` prop. Passing `aria-label` makes it visible to screen readers.
