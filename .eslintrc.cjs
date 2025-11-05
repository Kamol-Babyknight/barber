/* eslint-env node */
module.exports = {
  root: true,
  env: { browser: true, node: true, es2022: true },
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  plugins: [
    '@typescript-eslint',
    'react',
    'react-hooks',
    'import',
    'unicorn',
    'prettier'
  ],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:import/recommended',
    'plugin:import/typescript',
    'plugin:unicorn/recommended',
    'plugin:prettier/recommended'
  ],
  settings: {
    react: { version: 'detect' },
    'import/resolver': {
      typescript: true,
      alias: {
        map: [
          ['@app', './src/app'],
          ['@pages', './src/pages'],
          ['@widgets', './src/widgets'],
          ['@features', './src/features'],
          ['@entities', './src/entities'],
          ['@shared', './src/shared']
        ],
        extensions: ['.ts', '.tsx', '.js', '.jsx']
      }
    }
  },
  rules: {
    'prettier/prettier': ['error', { endOfLine: 'lf' }],
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    'import/no-unresolved': 'error',
    'import/order': ['error', {
      'groups': ['builtin', 'external', 'internal', 'parent', 'sibling', 'index', 'object', 'type'],
      'pathGroups': [
        { 'pattern': '@app/**', 'group': 'internal', 'position': 'before' },
        { 'pattern': '@pages/**', 'group': 'internal', 'position': 'before' },
        { 'pattern': '@widgets/**', 'group': 'internal', 'position': 'before' },
        { 'pattern': '@features/**', 'group': 'internal', 'position': 'before' },
        { 'pattern': '@entities/**', 'group': 'internal', 'position': 'before' },
        { 'pattern': '@shared/**', 'group': 'internal', 'position': 'before' }
      ],
      'pathGroupsExcludedImportTypes': ['builtin'],
      'alphabetize': { 'order': 'asc', 'caseInsensitive': true },
      'newlines-between': 'always'
    }],
    'unicorn/filename-case': ['error', {
      cases: { camelCase: true, pascalCase: true },
      ignore: ['^index\.ts$', '^index\.tsx$']
    }]
  },
  overrides: [
    {
      files: ['src/shared/**/*'],
      rules: {
        'no-restricted-imports': ['error', { patterns: ['@entities/*', '@features/*', '@widgets/*', '@pages/*'] }]
      }
    },
    {
      files: ['src/entities/**/*'],
      rules: {
        'no-restricted-imports': ['error', { patterns: ['@features/*', '@widgets/*', '@pages/*'] }]
      }
    },
    {
      files: ['src/features/**/*'],
      rules: {
        'no-restricted-imports': ['error', { patterns: ['@widgets/*', '@pages/*'] }]
      }
    },
    {
      files: ['src/widgets/**/*'],
      rules: {
        'no-restricted-imports': ['error', { patterns: ['@pages/*'] }]
      }
    }
  ]
};
