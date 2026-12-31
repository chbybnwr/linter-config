export {
  vitestConfig as default,
  //
}
void 0

/** @type {import("vitest/config").ViteUserConfig} */
const vitestConfig = {
  test: {
    // oxlint-disable-next-line typescript/strict-boolean-expressions node/no-process-env
    reporters: process.env['GITHUB_ACTIONS']
      ? ['default', 'github-actions']
      : ['default'],
    silent: 'passed-only',
    passWithNoTests: true,
  },
}

void 0
//
