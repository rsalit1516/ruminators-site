import { describe, expect, it } from 'vitest'
import { formatPhotoCredits } from '@/lib/photo-credits'

describe('formatPhotoCredits', () => {
  it('returns null when no photo has a credit', () => {
    expect(formatPhotoCredits([])).toBeNull()
    expect(formatPhotoCredits([{}, {}])).toBeNull()
  })

  it('credits a single photo', () => {
    expect(formatPhotoCredits([{ credit: 'Ann' }])).toBe('Photo: Ann')
  })

  it('names each photographer once, in order of appearance', () => {
    expect(formatPhotoCredits([{ credit: 'Bob' }, { credit: 'Ann' }, { credit: 'Bob' }])).toBe('Photos: Bob and Ann')
  })

  it('says "others" when some photos are uncredited', () => {
    expect(formatPhotoCredits([{ credit: 'Ann' }, {}])).toBe('Photos: Ann and others')
    expect(formatPhotoCredits([{ credit: 'Ann' }, {}, { credit: 'Bob' }])).toBe('Photos: Ann, Bob, and others')
  })
})
