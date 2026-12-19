#!/usr/bin/env node
/**
 * Read only structure check.
 * Run from the app root: pnpm check:structure
 *
 * Checks layer import direction, file suffixes, barrels, tests,
 * hex colors in style files, and registry coverage.
 * Copied from the boilerplate's scripts/check-structure.mjs and adapted:
 * styles are Tailwind class strings in X.Styles.ts (verdict Path 1), paths
 * split on the OS separator, @/mocks only from a page's X.Services.ts,
 * page folders are found by where they sit (components/pages/<area>/<Name>/),
 * every component and page folder has X.Tests.ts, and the registry is the
 * table in design.system.md.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, dirname, join, relative, sep } from 'node:path'

const root = process.cwd()
const src = join(root, 'src')
const errors = []
const notes = []

if (!existsSync(src)) {
  console.log('no src folder, nothing to check')
  process.exit(0)
}

const COMPONENT_LAYERS = ['atoms', 'molecules', 'organisms', 'templates']

const MOCKS = /^@\/mocks/

const FORBIDDEN = {
  atoms: [
    /^@\/components\/(molecules|organisms|templates|pages)/,
    /^@\/services/,
    /^@\/store/,
    /^@\/context/,
    MOCKS,
  ],
  molecules: [/^@\/components\/(organisms|templates|pages)/, /^@\/services/, /^@\/store/, MOCKS],
  organisms: [/^@\/components\/(templates|pages)/, /^@\/services/, /^@\/store/, MOCKS],
  templates: [/^@\/components\/pages/, /^@\/services/, /^@\/store/, MOCKS],
  // Pages have no layer ban of their own, but must be listed: without this key the loop below
  // skipped pages, so the boilerplate's page-to-page check never ran.
  pages: [],
  services: [/^@\/components/, /^@\/store/],
}

const HEX = /#[0-9a-fA-F]{3,8}\b/
const IMPORT_FROM = /from\s+['"]([^'"]+)['"]/g

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path, out)
    else out.push(path)
  }
  return out
}

function subfolders(dir) {
  return readdirSync(dir)
    .map((name) => join(dir, name))
    .filter((path) => statSync(path).isDirectory())
}

function layerOf(file) {
  // The boilerplate split on '/', so on Windows no file had a layer and nothing was checked.
  const parts = relative(src, file).split(sep)
  if (parts[0] === 'components') {
    if (parts[1] === 'pages') return 'pages'
    if (COMPONENT_LAYERS.includes(parts[1])) return parts[1]
  }
  if (parts[0] === 'services') return 'services'
  return null
}

function checkComponentFolder(dir) {
  const name = basename(dir)
  const label = relative(root, dir)
  const files = readdirSync(dir)

  if (!existsSync(join(dir, 'index.ts'))) {
    errors.push(`${label}: missing index.ts`)
  }

  if (!existsSync(join(dir, `${name}.Styles.ts`))) {
    errors.push(`${label}: missing ${name}.Styles.ts`)
  }

  if (!existsSync(join(dir, `${name}.Tests.ts`))) {
    errors.push(`${label}: missing ${name}.Tests.ts`)
  }

  const components = files.filter((file) => /\.Component\.tsx?$/.test(file))
  if (components.length === 0) {
    errors.push(`${label}: missing ${name}.Component.tsx`)
  }

  for (const file of files) {
    const match = file.match(/^(.*)\.(Component|Styles|Types|Tests)\./)
    if (match && match[1] !== name) {
      errors.push(`${label}: prefix ${match[1]} does not match folder ${name}`)
    }
  }
}

function checkPageFolder(dir) {
  const name = basename(dir)
  const label = relative(root, dir)

  if (!existsSync(join(dir, 'index.ts'))) {
    errors.push(`${label}: missing index.ts`)
  }

  if (!existsSync(join(dir, `${name}.Layout.tsx`))) {
    errors.push(`${label}: missing ${name}.Layout.tsx`)
  }

  if (!existsSync(join(dir, `${name}.Services.ts`))) {
    errors.push(`${label}: missing ${name}.Services.ts`)
  }

  if (!existsSync(join(dir, `${name}.Styles.ts`))) {
    errors.push(`${label}: missing ${name}.Styles.ts`)
  }

  if (!existsSync(join(dir, `${name}.Tests.ts`))) {
    errors.push(`${label}: missing ${name}.Tests.ts`)
  }
}

for (const layer of COMPONENT_LAYERS) {
  const dir = join(src, 'components', layer)
  if (!existsSync(dir)) continue
  for (const name of readdirSync(dir)) {
    const child = join(dir, name)
    if (statSync(child).isDirectory()) checkComponentFolder(child)
  }
}

const pagesDir = join(src, 'components', 'pages')
if (existsSync(pagesDir)) {
  // Every folder at components/pages/<area>/<Name>/ is a page, whatever it holds, so a page
  // missing its X.Layout.tsx still gets checked.
  for (const area of subfolders(pagesDir)) {
    for (const page of subfolders(area)) checkPageFolder(page)
  }
  const componentFiles = walk(pagesDir).filter((file) => /\.Component\.tsx$/.test(file))
  for (const file of componentFiles) {
    checkComponentFolder(dirname(file))
  }
}

const files = walk(src)

for (const file of files) {
  if (!/\.(ts|tsx)$/.test(file)) continue
  const label = relative(root, file)
  const source = readFileSync(file, 'utf8')
  const layer = layerOf(file)

  if (layer && FORBIDDEN[layer]) {
    for (const match of source.matchAll(IMPORT_FROM)) {
      const spec = match[1]
      if (FORBIDDEN[layer].some((rule) => rule.test(spec))) {
        errors.push(`${label}: ${layer} must not import ${spec}`)
      }
      if (layer === 'pages' && spec.startsWith('@/components/pages/')) {
        errors.push(`${label}: page must not import another page (${spec})`)
      }
      // Data enters a page only through its X.Services.ts.
      if (layer === 'pages' && MOCKS.test(spec) && !file.endsWith('.Services.ts')) {
        errors.push(`${label}: only X.Services.ts may import ${spec}`)
      }
    }
  }

  if (/\.Styles\.ts$/.test(file)) {
    const hit = source.match(HEX)
    if (hit) errors.push(`${label}: hex color ${hit[0]}, use a token`)
  }
}

const registry = join(
  root,
  'claude-instructions',
  'architecture',
  'design-system',
  'design.system.md',
)
if (existsSync(registry)) {
  const text = readFileSync(registry, 'utf8')
  for (const layer of COMPONENT_LAYERS) {
    const dir = join(src, 'components', layer)
    if (!existsSync(dir)) continue
    for (const name of readdirSync(dir)) {
      if (!statSync(join(dir, name)).isDirectory()) continue
      // A table row "| layer | Name |"; Prettier pads the cells, so spaces may vary.
      if (!new RegExp(`\\|\\s*${layer}\\s*\\|\\s*${name}\\s*\\|`).test(text)) {
        errors.push(`design.system.md: no registry row for ${layer}/${name}`)
      }
    }
  }
} else {
  notes.push('design.system.md not found, registry check skipped')
}

for (const note of notes) console.log(`note ${note}`)

if (errors.length > 0) {
  console.error(`structure check failed, ${errors.length} issue(s)`)
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}

console.log(`structure check passed, ${files.length} files scanned`)
