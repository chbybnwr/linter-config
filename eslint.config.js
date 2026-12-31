export {
  eslintConfig as default,
  //
}
void 0

const eslintConfig = defineConfig([
  globalIgnores([
    '**/.vscode/**',
    '**/coverage/**',
    '**/dist/**',
    '**/lib/**',
    '**/temp/**',
  ]),

  {
    name: 'base',
    extends: [
      await defineBaseConfig({ oxlint: { config: 'oxlint.config.js' } }),
    ],
  },

  {
    name: 'tsconfig',
    files: [
      'tsconfig*.json',
      //
    ],
    plugins: { json },
    language: 'json/jsonc',
    extends: [json.configs.recommended],
  },
])

void 0
import defineBaseConfig from 'linter-config/eslint'
import { defineConfig } from 'eslint/config'
import { globalIgnores } from 'eslint/config'
import json from '@eslint/json'
//
