import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FlatCompat } from '@eslint/eslintrc';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const compat = new FlatCompat({ baseDirectory: __dirname });

export default [
  ...compat.extends('next/core-web-vitals'),
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      'supabase/types/**',
      'dist/**',
    ],
  },
  {
    rules: {
      'react-hooks/set-state-in-effect': 'off',
      '@next/next/no-page-custom-font': 'off',
    },
  },
];
