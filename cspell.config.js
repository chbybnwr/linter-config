export {
  cspellConfig as default,
  //
}
void 0

/** @type {import("cspell").CSpellSettings} */
const cspellConfig = {
  version: '0.2',
  language: 'en',
  ignorePaths: [
    'pnpm-lock.yaml',
    '**/__snapshots__/**',
    //
  ],
  useGitignore: true,
  dictionaries: ['dictionary'],

  dictionaryDefinitions: [
    {
      name: 'dictionary',
      path: './dictionary.txt',
      addWords: true,
    },
  ],
}
