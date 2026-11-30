import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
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
  globalIgnores(['dist']),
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
  },
  {
    // Import boundaries: which folder may import which. See docs/decisions.md.
    files: ['src/**/*.{ts,tsx}'],
    plugins: { boundaries, 'import-x': importX },
    settings: {
      // Both plugins resolve imports (incl. '@/') the way TypeScript does.
      'import/resolver': { typescript: true },
      'import-x/resolver-next': [createTypeScriptImportResolver()],
      // Let import-x parse .ts/.tsx files when it follows imports (needed for no-cycle).
      'import-x/extensions': ['.ts', '.tsx'],
      'import-x/parsers': { '@typescript-eslint/parser': ['.ts', '.tsx'] },
      'boundaries/elements': [
        { type: 'app', pattern: 'src/app' },
        // Each folder under features/ is its own element; its name is captured as `feature`.
        { type: 'feature', pattern: 'src/features/*', capture: ['feature'] },
        { type: 'shared', pattern: SHARED },
      ],
    },
    rules: {
      // Default-deny: a new folder is blocked until you decide where it belongs.
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            // app composes everything, but reaches a feature only through its index.ts.
            {
              from: { element: { type: 'app' } },
              allow: { to: { element: { types: ['app', 'shared'] } } },
            },
            {
              from: { element: { type: 'app' } },
              allow: { to: { element: { type: 'feature', fileInternalPath: 'index.ts' } } },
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
            // shared never imports features or app.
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
