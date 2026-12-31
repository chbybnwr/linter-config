describe('oxlint config', () => {
  it('matches snapshot', () => {
    expect(oxlintConfig).toMatchSnapshot()
  })
})

void 0
import { describe } from 'vitest'
import { expect } from 'vitest'
import { it } from 'vitest'
import oxlintConfig from './oxlint.ts'
//
