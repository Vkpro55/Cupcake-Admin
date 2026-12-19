# Boilerplate reference

`images/` holds diagrams of a separate learning boilerplate, not of Cupcake. They show its structure: a `components/atoms/` folder, PascalCase files, per-component CSS files, a Redux store with slices and sagas, and a `services/` layer.

Use them to learn the ideas (layers, data flow, naming). Cupcake now copies the boilerplate's structure (folders, `Name.Role.ext` names, the header block), so on structure the boilerplate wins; `migration.boilerplate.md` lists where Cupcake differs (Tailwind instead of CSS files, no Redux, and the decisions in its section 2). On everything else (styling rules, data, the API), `CLAUDE.md` and `design-system/design.system.md` win.
