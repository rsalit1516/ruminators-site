import { describe, it, expect } from 'vitest'
import { cn } from '@/lib/utils'

describe('cn', () => {
  it('joins class names and drops falsy values', () => {
    expect(cn('px-2', false && 'hidden', undefined, 'py-1')).toBe('px-2 py-1')
  })

  it('lets later Tailwind classes override conflicting earlier ones', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4')
  })
})
