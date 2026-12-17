import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import js from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import skipFormatting from 'eslint-config-prettier/flat'
export default defineConfig([
  {
    name: 'backend/files-to-lint',
    files: ['**/*.{js,mjs,cjs}'],
  },
  globalIgnores(['**/node_modules/**', '**/dist/**', '**/coverage/**']),
  {
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        ...globals.node,
      },
    },
  },
  js.configs.recommended,
  skipFormatting,
  {
    name: 'backend/custom-formatting',
    files: ['**/*.{js,mjs,cjs}'],
    plugins: {
      '@stylistic': stylistic,
    },
    rules: {
      // Remove all blank lines
      '@stylistic/no-multiple-empty-lines': [
        'error',
        {
          max: 0,
          maxEOF: 0,
          maxBOF: 0,
        },
      ],
      // No blank lines between consecutive variable declarations
      '@stylistic/padding-line-between-statements': [
        'error',
        {
          blankLine: 'never',
          prev: ['const', 'let', 'var'],
          next: ['const', 'let', 'var'],
        },
      ],
      // Allow console.log in backend
      'no-console': 'off',
      // Warn about unused variables
      'no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
    },
  },
])
