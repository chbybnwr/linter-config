// oxlint-disable sort-keys

export {
  oxlintConfig as default,
  //
}
void 0

/** @type {import("oxlint").OxlintConfig} */
const oxlintConfig = {
  env: {
    builtin: true,
  },
  options: {
    typeAware: true,
    reportUnusedDisableDirectives: 'warn',
  },
  settings: {
    vitest: {
      typecheck: true,
    },
  },
  plugins: [
    'eslint',
    'typescript',
    'unicorn',
    'oxc',
    'import',
    'jsdoc',
    'node',
    'promise',
    'vitest',
  ],
  categories: {
    correctness: 'error',
    suspicious: 'warn',
    pedantic: 'warn',
    perf: 'warn',
    style: 'warn',
    restriction: 'warn',
    nursery: 'off',
  },
  // oxlint-enable sort-keys
  overrides: [
    {
      files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
      rules: {
        'capitalized-comments': 'off',
        'eqeqeq': ['error', 'smart'],
        'func-names': 'off',
        'func-style': ['warn', 'declaration', { allowArrowFunctions: true }],
        'id-length': 'off',
        'max-lines-per-function': 'off',
        'max-statements': 'off',
        'no-duplicate-imports': 'off',
        'no-eq-null': 'off',
        'no-magic-numbers': ['warn', { ignore: [0, 1] }],
        'no-param-reassign': ['warn', { props: true }],
        'no-ternary': 'off',
        'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
        'no-use-before-define': 'off',
        'no-void': ['warn', { allowAsStatement: true }],
        'one-var': 'off',
        'prefer-arrow-callback': 'off',
        'sort-imports': 'off',
        'sort-keys': 'off',
      },
    },
    {
      files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
      rules: {
        'import/exports-last': 'off',
        'import/first': 'off',
        'import/max-dependencies': 'off',
        'import/no-anonymous-default-export': 'off',
        'import/no-duplicates': 'off',
        'import/no-named-export': 'off',
        'import/prefer-default-export': 'off',
        'jsdoc/require-param': 'off',
        'jsdoc/require-returns': 'off',
        'oxc/no-async-await': 'off',
        'oxc/no-optional-chaining': 'off',
        'oxc/no-rest-spread-properties': 'off',
        'typescript/ban-types': 'off',
        'typescript/explicit-function-return-type': [
          'warn',
          { allowExpressions: true },
        ],
        'typescript/no-empty-object-type': 'off',
        'typescript/prefer-readonly-parameter-types': 'off',
        'unicorn/no-null': ['off'],
        'unicorn/prefer-export-from': 'off',
      },
    },
    {
      files: ['*.{test,spec}.{js,mjs,cjs,ts,mts,cts}'],
      rules: {
        'import/no-nodejs-modules': 'off',
      },
    },
    {
      files: [
        '**/*.{test,spec}*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
        '**/*.{test,spec}-d*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
      ],
      rules: {
        'symbol-description': 'off',
        'vitest/consistent-test-filename': [
          'warn',
          { pattern: '.*.spec(-d)?.ts(x)?$' },
        ],
        'vitest/no-importing-vitest-globals': 'off',
        'vitest/prefer-expect-assertions': 'off',
        'vitest/prefer-to-be-falsy': 'off',
        'vitest/prefer-to-be-truthy': 'off',
        'vitest/require-test-timeout': 'off',
      },
    },
    {
      files: [
        '**/*.{test,spec}-d.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
        '!**/*.error.{test,spec}-d.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
      ],
      rules: {
        'vitest/require-hook': 'off',
      },
    },
    {
      files: ['**/*.error.{test,spec}-d.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
      rules: {
        'typescript/ban-ts-comment': ['warn', { 'ts-expect-error': false }],
        'vitest/expect-expect': 'off',
      },
    },
    {
      files: ['*.config.{js,mjs,cjs,ts,mts,cts}'],
      rules: {
        'import/no-default-export': 'off',
        'import/no-nodejs-modules': 'off',
        'node/no-top-level-await': 'off',
      },
    },
    {
      files: ['oxlint.config.*'],
      rules: {
        'sort-keys': 'warn',
      },
    },
    {
      files: ['src/**'],
      rules: {
        'import/no-default-export': 'off',
        'node/no-top-level-await': 'off',
      },
    },
    {
      files: ['src/oxlint.*'],
      rules: {
        'sort-keys': 'warn',
      },
    },
  ],
  // oxlint-disable sort-keys
}
