# Contract cards

`contracts/<package>.md` holds one card per library function we use (scoped packages: `@scope__name.md`). `tools/contract-hover` shows the card when you hover the function in VS Code.

When you implement code:

- Write the card for every library function you call that has none. Read the function's code in `node_modules`, not the docs, and answer for the installed version.
- Keep the format below: the hover tool reads `## name` and `version: x`.
- End the reply with a `Used:` list: each function you called, and whether its card or JSDoc is new or already existed.

Format:

```md
## <function name>

version: <installed version>

**Does:** <what it does, in one sentence>

**Input:** <what the type can't say: range, meaning, what bad input does>

**Output:** <what it returns, including empty or null, and whether it throws>

**Gotcha:** <what can still go wrong when the types are right>
```
