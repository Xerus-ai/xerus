import { describe, it, expect } from 'vitest'
import { formatSize } from '../file-utils'

describe('formatSize', () => {
  it('shows 0 B for an empty file', () => {
    expect(formatSize(0)).toBe('0 B')
  })

  it('shows nothing when the size is unknown', () => {
    expect(formatSize(undefined)).toBe('')
  })
})
