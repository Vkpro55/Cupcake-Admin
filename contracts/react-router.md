# react-router

## useSearchParams

version: 8.5.3

**Does:** reads the current URL's query (`?plan=Gold&city=Pune`) and gives a setter that navigates to a new one.

**Input:** optional defaults (`"?tab=1"`, `{ city: ['Pune', 'Goa'] }`, a `URLSearchParams`), used only while the URL has no query yet. They are **not** written to the URL.

**Output:** `[searchParams, setSearchParams]`. `searchParams` is a `URLSearchParams` and only changes when the query changes. `setSearchParams(next, options?)` takes params or `prev => next` (`prev` is a copy) and calls `navigate('?' + next)`.

**Gotcha:** the setter replaces the **whole** query, so any key you leave out is dropped. It **pushes** a history entry by default (Back undoes it); pass `{ replace: true }` for typing or live edits. Two calls in the same tick don't build on each other, unlike `useState`. Values are always strings (or missing): parse and validate them.
