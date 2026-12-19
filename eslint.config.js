import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import react from 'eslint-plugin-react'
import boundaries from 'eslint-plugin-boundaries'
import { importX } from 'eslint-plugin-import-x'
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript'
import { defineConfig, globalIgnores } from 'eslint/config'

// Short builders for the policies below.
const allowTo = (...types) => types.map((type) => ({ to: { element: { type } } }))
const typeOnly = (...types) =>
  types.map((type) => ({ to: { element: { type } }, dependency: { kind: 'type' } }))
const UTILS = ['utils', 'utils-barrel']

export default defineConfig([
  // .review/snapshot holds the check skill's copies of old code, not code to lint.
  globalIgnores(['dist', '.review']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      // Type-aware rules: catch bugs that need type info (e.g. unhandled promises, unsafe any).
      tseslint.configs.strictTypeChecked,
      // Type-aware style rules: consistent idioms (e.g. ?? over ||, Record<> over index types).
      tseslint.configs.stylisticTypeChecked,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      // Type-aware rules read types via tsconfig; projectService finds the right one per file.
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    plugins: { react },
    rules: {
      // Early return instead of else after return.
      'no-else-return': ['error', { allowElseIf: false }],
      // No deep nesting: extract a function or return early.
      'max-depth': ['error', 2],
      // Simple functions: few branches, short bodies.
      complexity: ['error', 8],
      'max-lines-per-function': ['warn', 50],
      // More than 3 params? Pass one object instead.
      'max-params': ['error', 3],
      // Nested ternaries are hard to read: use if/else or a lookup.
      'no-nested-ternary': 'error',
      // Don't change inputs: copy instead of mutating arguments.
      'no-param-reassign': 'error',
      // A switch over a union must handle every case (or have a default).
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
      // {count && <X/>} renders "0" when count is 0: use count > 0 && ... or a ternary.
      'react/jsx-no-leaked-render': 'error',
      // str.toString(), String(str), !!bool: converting to the type it already has is noise.
      '@typescript-eslint/no-unnecessary-type-conversion': 'error',
      // Never reassigned? Use const so readers know it won't change.
      'prefer-const': 'error',
    },
  },
  {
    // Import boundaries: which folder may import which. See CLAUDE.md ("Structure").
    files: ['src/**/*.{ts,tsx}'],
    plugins: { boundaries, 'import-x': importX },
    settings: {
      // Both plugins resolve imports (incl. '@/') the way TypeScript does.
      'import/resolver': { typescript: true },
      'import-x/resolver-next': [createTypeScriptImportResolver()],
      // Let import-x parse .ts/.tsx files when it follows imports (needed for no-cycle).
      'import-x/extensions': ['.ts', '.tsx'],
      'import-x/parsers': { '@typescript-eslint/parser': ['.ts', '.tsx'] },
      // Files that need rules of their own, whatever folder they sit in.
      'boundaries/files': [
        // The two root files: main.tsx renders App, App renders the router.
        { category: 'entry', pattern: 'src/{main,App}.tsx' },
        // A page's data door: the only page file that may read mocks (and services, later).
        { category: 'page-services', pattern: 'src/components/pages/*/*/*.Services.ts' },
      ],
      // One element per layer (see CLAUDE.md, Structure). More specific patterns come first.
      'boundaries/elements': [
        { type: 'routes', pattern: 'src/routes' },
        // One element per page (pages/<area>/<Page>, Parts included), then the area barrel.
        { type: 'page', pattern: 'src/components/pages/*/*', capture: ['area', 'page'] },
        { type: 'page-area', pattern: 'src/components/pages/*', capture: ['area'] },
        { type: 'templates', pattern: 'src/components/templates' },
        { type: 'organisms', pattern: 'src/components/organisms' },
        { type: 'molecules', pattern: 'src/components/molecules' },
        { type: 'atoms', pattern: 'src/components/atoms' },
        { type: 'hooks', pattern: 'src/hooks' },
        // Each util folder is its own element; src/utils/index.ts is the barrel.
        { type: 'utils', pattern: 'src/utils/*', capture: ['util'] },
        { type: 'utils-barrel', pattern: 'src/utils' },
        { type: 'types', pattern: 'src/types' },
        { type: 'config', pattern: 'src/config' },
        { type: 'mocks', pattern: 'src/mocks' },
        { type: 'assets', pattern: 'src/assets' },
      ],
    },
    rules: {
      // Default-deny: a new folder is blocked until you decide where it belongs.
      // A layer imports only layers below it: atoms -> molecules -> organisms -> templates -> pages.
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            // The entry renders the router.
            {
              from: { file: { categories: 'entry' } },
              allow: [{ to: { file: { categories: 'entry' } } }, ...allowTo('routes')],
            },
            // routes reach pages only through the area barrel or a page's index.ts.
            {
              from: { element: { type: 'routes' } },
              allow: [
                ...allowTo('routes', 'page-area', 'templates', 'organisms'),
                { to: { element: { type: 'page', fileInternalPath: 'index.ts' } } },
              ],
            },
            // The area barrel re-exports each page's index.ts.
            {
              from: { element: { type: 'page-area' } },
              allow: { to: { element: { type: 'page', fileInternalPath: 'index.ts' } } },
            },
            // A page uses its own files (Parts included) and the layers below, never another page.
            {
              from: { element: { type: 'page' } },
              allow: [
                {
                  to: {
                    element: {
                      type: 'page',
                      captured: {
                        area: '{{ from.element.captured.area }}',
                        page: '{{ from.element.captured.page }}',
                      },
                    },
                  },
                },
                ...allowTo(
                  'templates',
                  'organisms',
                  'molecules',
                  'atoms',
                  'hooks',
                  'types',
                  'config',
                ),
                ...allowTo(...UTILS),
                { to: { element: { type: 'routes', fileInternalPath: 'routes.config.ts' } } },
              ],
            },
            // Data enters a page only through its X.Services.ts.
            { from: { file: { categories: 'page-services' } }, allow: allowTo('mocks') },
            {
              from: { element: { type: 'templates' } },
              allow: allowTo('templates', 'organisms', 'molecules', 'atoms', 'types', ...UTILS),
            },
            {
              from: { element: { type: 'organisms' } },
              allow: allowTo(
                'organisms',
                'molecules',
                'atoms',
                'types',
                'config',
                'assets',
                ...UTILS,
              ),
            },
            {
              from: { element: { type: 'molecules' } },
              allow: allowTo('molecules', 'atoms', 'types', ...UTILS),
            },
            { from: { element: { type: 'atoms' } }, allow: allowTo('atoms', 'types', ...UTILS) },
            {
              from: { element: { type: 'hooks' } },
              allow: allowTo('hooks', 'types', 'config', ...UTILS),
            },
            // A util uses util folders (its own or another, by relative path) and the shared types;
            // the barrel re-exports them. import-x/no-cycle keeps two utils from importing each other.
            { from: { element: { type: 'utils' } }, allow: allowTo('utils', 'types') },
            { from: { element: { type: 'utils-barrel' } }, allow: allowTo('utils') },
            {
              from: { element: { type: 'types' } },
              allow: [...allowTo('types'), ...typeOnly('config')],
            },
            {
              from: { element: { type: 'config' } },
              allow: [
                ...allowTo('config', 'types'),
                ...typeOnly('molecules'),
                { to: { element: { type: 'routes', fileInternalPath: 'routes.config.ts' } } },
              ],
            },
            { from: { element: { type: 'mocks' } }, allow: allowTo('mocks', 'types') },
          ],
        },
      ],
      // Circular imports cause "undefined at runtime" bugs.
      'import-x/no-cycle': 'error',
    },
  },
  {
    // One icon import point: lucide-react only inside atoms/Icon, so IconName lists every icon.
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/components/atoms/Icon/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: 'lucide-react', message: 'Use <Icon name="…" /> from @/components/atoms.' },
          ],
        },
      ],
    },
  },
])
