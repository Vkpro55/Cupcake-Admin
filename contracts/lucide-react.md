# lucide-react

## ChevronDown

version: 1.87.0

**Does:** renders the "chevron down" icon as an inline `<svg>` (24×24 viewBox, `stroke="currentColor"`).

**Input:** any SVG prop plus `size`, `color`, `strokeWidth`, `absoluteStrokeWidth`. Size it with classes (`size-3`); it inherits the text colour.

**Output:** an `<svg class="lucide lucide-chevron-down …">` element.

**Gotcha:** it adds `aria-hidden="true"` by itself only when you pass no `aria-*`, `role` or `title` prop. Passing `aria-label` makes it visible to screen readers.

## Ellipsis

version: 1.87.0

**Does:** renders three dots in a row ("more") as an inline `<svg>` (24×24 viewBox, `stroke="currentColor"`).

**Input:** same as every lucide icon: any SVG prop plus `size`, `color`, `strokeWidth`, `absoluteStrokeWidth`. Size it with classes (`size-4`); it inherits the text colour.

**Output:** an `<svg class="lucide lucide-ellipsis …">` element.

**Gotcha:** it adds `aria-hidden="true"` by itself only when you pass no `aria-*`, `role` or `title` prop. An icon-only button still needs its own `aria-label`.

## Pause

version: 1.87.0

**Does:** renders two upright bars ("pause") as an inline `<svg>` (24×24 viewBox, `stroke="currentColor"`).

**Input:** same as every lucide icon (see Ellipsis).

**Output:** an `<svg class="lucide lucide-pause …">` element.

**Gotcha:** same aria-hidden rule as Ellipsis: decorative unless you pass `aria-*`, `role` or `title`.

## Play

version: 1.87.0

**Does:** renders a right-pointing triangle ("play") as an inline `<svg>` (24×24 viewBox, `stroke="currentColor"`).

**Input:** same as every lucide icon (see Ellipsis).

**Output:** an `<svg class="lucide lucide-play …">` element.

**Gotcha:** same aria-hidden rule as Ellipsis: decorative unless you pass `aria-*`, `role` or `title`.

## Ban

version: 1.87.0

**Does:** renders a circle with a diagonal slash ("not allowed") as an inline `<svg>` (24×24 viewBox, `stroke="currentColor"`).

**Input:** same as every lucide icon (see Ellipsis).

**Output:** an `<svg class="lucide lucide-ban …">` element.

**Gotcha:** same aria-hidden rule as Ellipsis. The name is the icon, not an action: importing it bans no one.

## Trash

version: 1.87.0

**Does:** renders a bin with two inner lines ("delete") as an inline `<svg>` (24×24 viewBox, `stroke="currentColor"`).

**Input:** same as every lucide icon (see Ellipsis).

**Output:** an `<svg class="lucide lucide-trash …">` element.

**Gotcha:** same aria-hidden rule as Ellipsis: decorative unless you pass `aria-*`, `role` or `title`.

## ChevronLeft

version: 1.87.0

**Does:** renders a left-pointing chevron (`m15 18-6-6 6-6`) as an inline `<svg>` (24×24 viewBox, `stroke="currentColor"`).

**Input:** same as every lucide icon (see Ellipsis).

**Output:** an `<svg class="lucide lucide-chevron-left …">` element.

**Gotcha:** same aria-hidden rule as Ellipsis. In an icon-only Prev button, put `aria-label` on the button, not the icon.

## ChevronRight

version: 1.87.0

**Does:** renders a right-pointing chevron as an inline `<svg>` (24×24 viewBox, `stroke="currentColor"`).

**Input:** same as every lucide icon (see Ellipsis).

**Output:** an `<svg class="lucide lucide-chevron-right …">` element.

**Gotcha:** same as ChevronLeft: label the button, not the icon.

## Check

version: 1.87.0

**Does:** renders a tick mark as an inline `<svg>` (24×24 viewBox, `stroke="currentColor"`).

**Input:** same as every lucide icon (see Ellipsis).

**Output:** an `<svg class="lucide lucide-check …">` element.

**Gotcha:** same aria-hidden rule as Ellipsis: decorative unless you pass `aria-*`, `role` or `title`.

## Search

version: 1.87.0

**Does:** renders the "search" (magnifying glass) icon as an inline `<svg>` (24×24 viewBox, `stroke="currentColor"`).

**Input:** any SVG prop plus `size`, `color`, `strokeWidth`, `absoluteStrokeWidth`. Size it with classes (`size-4`); it inherits the text colour.

**Output:** an `<svg class="lucide lucide-search …">` element.

**Gotcha:** it adds `aria-hidden="true"` by itself only when you pass no `aria-*`, `role` or `title` prop. `strokeWidth={undefined}` falls back to 2.

## Users

version: 1.87.0

**Does:** renders the "users" (two people) icon as an inline `<svg>` (24×24 viewBox, `stroke="currentColor"`).

**Input:** any SVG prop plus `size`, `color`, `strokeWidth`, `absoluteStrokeWidth`. Size it with classes (`size-4`); it inherits the text colour.

**Output:** an `<svg class="lucide lucide-users …">` element.

**Gotcha:** it adds `aria-hidden="true"` by itself only when you pass no `aria-*`, `role` or `title` prop. `strokeWidth={undefined}` falls back to 2.
