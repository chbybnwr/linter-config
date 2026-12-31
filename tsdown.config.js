export {
  tsdownConfig as default,
  //
}
void 0

/** @type {import("tsdown").UserConfig} */
const tsdownConfig = {
  entry: {
    eslint: path.resolve(import.meta.dirname, 'src/eslint.ts'),
    oxlint: path.resolve(import.meta.dirname, 'src/oxlint.ts'),
    //
  },

  platform: 'node',
  fixedExtension: false,
  dts: {
    tsconfig: 'tsconfig.build.json',
  },
  minify: true,
  deps: {
    onlyBundle: [],
  },

  alias: {
    '#': fileURLToPath(new URL('src', import.meta.url)),
  },
}

void 0
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { URL } from 'node:url'
//
