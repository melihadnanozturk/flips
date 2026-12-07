import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';

export default defineConfig(
  globalIgnores(['**/dist/', '**/coverage/']),
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    // Project rule: named exports only (config files at the root still need default exports).
    files: ['**/src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-exports': [
        'error',
        { restrictDefaultExports: { direct: true, named: true, defaultFrom: true } },
      ],
    },
  },
  {
    files: ['apps/api/src/modules/*/domain/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            '@nestjs/*',
            'drizzle-orm*',
            'pg',
            'express',
            '**/application/**',
            '**/infrastructure/**',
            '**/presentation/**',
          ],
        },
      ],
    },
  },
  {
    files: ['apps/api/src/modules/*/presentation/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            'drizzle-orm*',
            'pg',
            '**/infrastructure/**',
          ],
        },
      ],
    },
  },
  {
    files: ['apps/api/src/modules/*/application/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            'drizzle-orm*',
            'pg',
            '**/presentation/**',
            '**/infrastructure/**',
          ],
        },
      ],
    },
  },
  {
    files: ['apps/api/src/modules/*/infrastructure/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            '**/presentation/**',
            '**/application/**',
          ],
        },
      ],
    },
  },
  {
    files: ['apps/api/src/shared/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: ['**/modules/**'],
        },
      ],
    },
  },
  {
    files: ['apps/web/src/**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      // Other features are reachable only through their index.ts.
      'no-restricted-imports': ['error', { patterns: ['@/features/*/*'] }],
    },
  },
  // Later blocks replace the rule options above, so each repeats the deep-feature ban.
  {
    files: ['apps/web/src/pages/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', { patterns: ['@/features/*/*', '@/app/*'] }],
    },
  },
  {
    files: ['apps/web/src/features/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: ['@/features/*/*', '@/pages/*', '@/app/*'] },
      ],
    },
  },
  {
    files: ['apps/web/src/shared/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', { patterns: ['@/features/*', '@/pages/*', '@/app/*'] }],
    },
  },
  prettier,
);
