// oxlint-disable sort-keys

export {
  oxlintConfig as default,
  //
}
void 0

/** @type {import("oxlint").OxlintConfig} */
const oxlintConfig = {
  extends: [baseConfig],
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
    {
      files: ['oxlint.config.*'],
      rules: {
        'sort-keys': 'warn',
      },
    },
  ],
  // oxlint-disable sort-keys
}

void 0
import baseConfig from 'linter-config/oxlint'
//
