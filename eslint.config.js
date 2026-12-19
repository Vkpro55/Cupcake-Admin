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

// Folders that any layer may import: domain-agnostic UI, hooks, lib singletons, utils...
const SHARED = [
  'src/components',
  'src/hooks',
  'src/lib',
  'src/utils',
  'src/types',
  'src/config',
  'src/stores',
]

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
      'boundaries/elements': [
        { type: 'routes', pattern: 'src/routes' },
        // One element per page (pages/<area>/<Page>, Parts included), then the area barrel.
        { type: 'page', pattern: 'src/components/pages/*/*', capture: ['area', 'page'] },
        { type: 'page-area', pattern: 'src/components/pages/*', capture: ['area'] },
        // Each folder under features/ is its own element; its name is captured as `feature`.
        { type: 'feature', pattern: 'src/features/*', capture: ['feature'] },
        { type: 'shared', pattern: SHARED },
        // Typed fake data. Only page data doors may read it once pages exist (migration batch 10).
        { type: 'mocks', pattern: 'src/mocks' },
      ],
    },
    rules: {
      // Default-deny: a new folder is blocked until you decide where it belongs.
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            // The entry renders the router.
            {
              from: { file: { categories: 'entry' } },
              allow: [
                { to: { file: { categories: 'entry' } } },
                { to: { element: { type: 'routes' } } },
              ],
            },
            // routes compose everything, but reach a feature only through its index.ts.
            {
              from: { element: { type: 'routes' } },
              allow: { to: { element: { types: ['routes', 'shared'] } } },
            },
            {
              from: { element: { type: 'routes' } },
              allow: { to: { element: { type: 'feature', fileInternalPath: 'index.ts' } } },
            },
            // routes reach pages only through the area barrel or a page's index.ts.
            {
              from: { element: { type: 'routes' } },
              allow: [
                { to: { element: { type: 'page-area' } } },
                { to: { element: { type: 'page', fileInternalPath: 'index.ts' } } },
              ],
            },
            // The area barrel re-exports each page's index.ts.
            {
              from: { element: { type: 'page-area' } },
              allow: { to: { element: { type: 'page', fileInternalPath: 'index.ts' } } },
            },
            // A page uses its own files (Parts included) and shared, never another page.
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
                { to: { element: { type: 'shared' } } },
              ],
            },
            // Data enters a page only through its X.Services.ts.
            {
              from: { file: { categories: 'page-services' } },
              allow: { to: { element: { type: 'mocks' } } },
            },
            // A feature may use its own files and shared, never another feature.
            {
              from: { element: { type: 'feature' } },
              allow: {
                to: {
                  element: {
                    type: 'feature',
                    captured: { feature: '{{ from.element.captured.feature }}' },
                  },
                },
              },
            },
            {
              from: { element: { type: 'feature' } },
              allow: { to: { element: { type: 'shared' } } },
            },
            // Migration: features read mocks until pages read them through X.Services.ts.
            {
              from: { element: { type: 'feature' } },
              allow: { to: { element: { type: 'mocks' } } },
            },
            // mocks are typed with shared types.
            {
              from: { element: { type: 'mocks' } },
              allow: { to: { element: { type: 'shared' } } },
            },
            // shared never imports features or routes.
            {
              from: { element: { type: 'shared' } },
              allow: { to: { element: { type: 'shared' } } },
            },
          ],
        },
      ],
      // Circular imports cause "undefined at runtime" bugs.
      'import-x/no-cycle': 'error',
    },
  },
])
