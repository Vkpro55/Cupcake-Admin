import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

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
])
