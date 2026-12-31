// oxlint-disable typescript/explicit-function-return-type
export {
  eslintConfig as default,
  //
}
void 0

// oxlint-disable-next-line typescript/explicit-module-boundary-types
async function eslintConfig(options: {
  oxlint: {
    config: string
  }
}) {
  const files = ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}']

  return defineConfig([
    {
      name: 'js',
      files,
      extends: [js.configs.recommended],
      languageOptions: {
        globals: globals.browser,
      },
    },

    {
      name: 'ts',
      files,
      extends: [
        tslint.configs.strictTypeChecked,
        tslint.configs.stylisticTypeChecked,
      ],
      languageOptions: {
        parserOptions: {
          projectService: true,
        },
      },
    },

    {
      name: 'import',
      files,
      extends: [
        importX.flatConfigs.recommended,
        importX.flatConfigs.typescript,
        //
      ],
      languageOptions: {
        parser: tslint.parser,
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
      settings: {
        'import-x/resolver-next': [
          createTypeScriptImportResolver(),
          createNodeResolver(),
        ],
      },
    },

    {
      name: 'x',
      files,
      extends: [
        // @ts-expect-error let me in
        x.configs.recommended,
      ],
    },

    {
      name: 'unicorn',
      files,
      extends: [unicorn.configs.unopinionated],
      languageOptions: {
        globals: globals.builtin,
      },
      rules: {
        'unicorn/no-named-default': 'off',
      },
    },

    {
      name: 'vitest',
      files: [
        '**/*.{test,spec}*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
        '**/*.{test,spec}-d*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
      ],
      extends: [vitest.configs.recommended],
      settings: {
        vitest: {
          typecheck: true,
        },
      },
    },

    {
      name: 'node',
      files,
      extends: [node.configs['flat/recommended']],
      rules: {
        'n/no-missing-import': 'off',
        'n/no-unsupported-features/node-builtins': ['error'],
      },
    },

    {
      name: 'stylistic',
      files,
      extends: [
        stylistic.configs.customize({
          arrowParens: true,
          braceStyle: '1tbs',
          severity: 'warn',
        }),
      ],
      rules: {
        '@stylistic/jsx-self-closing-comp': 'warn',
        '@stylistic/padding-line-between-statements': [
          'warn',
          { blankLine: 'never', prev: 'import', next: 'import' },
          { blankLine: 'always', prev: '*', next: 'block-like' },
          { blankLine: 'always', prev: 'block-like', next: '*' },
          { blankLine: 'always', prev: ['case', 'default'], next: '*' },
          { blankLine: 'always', prev: '*', next: 'return' },
        ],
      },
    },

    {
      name: 'json',
      files: ['**/*.json'],
      plugins: { json },
      language: 'json/json',
      extends: [json.configs.recommended],
    },

    {
      name: 'markdown',
      files: ['**/*.md'],
      plugins: { markdown },
      language: 'markdown/gfm',
      extends: [markdown.configs.recommended],
    },

    prettier,

    {
      name: 'oxlint',
      files,
      extends: [await oxlint.buildFromConfigFile(options.oxlint.config)],
    },
  ])
}

void 0
import { createNodeResolver } from 'eslint-plugin-import-x'
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript'
import { defineConfig } from 'eslint/config'
import globals from 'globals'
import { importX } from 'eslint-plugin-import-x'
import js from '@eslint/js'
import json from '@eslint/json'
import markdown from '@eslint/markdown'
import node from 'eslint-plugin-n'
import oxlint from 'eslint-plugin-oxlint'
import prettier from 'eslint-config-prettier/flat'
import stylistic from '@stylistic/eslint-plugin'
import tslint from 'typescript-eslint'
import unicorn from 'eslint-plugin-unicorn'
import vitest from '@vitest/eslint-plugin'
import x from '@txe/eslint-plugin-x'
//
