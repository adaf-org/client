/** @type {import('lint-staged').Config} */
export default {
  '*.{ts,tsx}': [
    'eslint --fix',
    () => 'tsc --noEmit',
  ],
}
