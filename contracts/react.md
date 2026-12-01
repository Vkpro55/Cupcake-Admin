# react

## useState

version: 19.3.1

**Does:** keeps a value between renders; calling the setter re-renders the component with the new value.

**Input:** the starting value, OR a function that returns it. The function runs only on the first render, so use it for expensive setup: `useState(() => parse(raw))`, not `useState(parse(raw))`.

**Output:** `[current, setter]`. The setter takes a new value OR `prev => next`.

**Gotcha:** `current` does not change until the next render, so reading it right after calling the setter gives the old value. Use `prev => next` when the new value depends on the old one. Replace objects and arrays (`{ ...user, name }`), don't mutate them, or React skips the re-render.
