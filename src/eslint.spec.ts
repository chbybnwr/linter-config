describe('eslint config', () => {
  it('matches snapshot', async () => {
    await expect(
      eslintConfig({
        oxlint: {
          config: path.join(import.meta.dirname, 'oxlint.ts'),
        },
      }),
    ).resolves.toMatchSnapshot()
  })
})

void 0
import { describe } from 'vitest'
import eslintConfig from './eslint.ts'
import { expect } from 'vitest'
import { it } from 'vitest'
import path from 'node:path'
//
