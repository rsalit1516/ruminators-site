import { describe, expect, it } from 'vitest'
import { membersSchema, parseContent, photosSchema, socialLinksSchema, videosSchema } from '@/lib/content/schema'

const photo = { id: 'a', src: '/images/gallery/a.webp', alt: 'A photo', width: 1600, height: 900 }

describe('parseContent', () => {
  it('returns the data when it is valid, with optional fields left out', () => {
    const members = [{ name: 'Jon', instrument: 'Keys' }]
    expect(parseContent('members.json', membersSchema, members)).toEqual(members)
  })

  it('names the file and the field in the error', () => {
    const load = () => parseContent('members.json', membersSchema, [{ name: 'Jon', instrument: '' }])
    expect(load).toThrow('content/members.json is invalid')
    expect(load).toThrow('[0].instrument')
  })

  it('rejects misspelled fields instead of ignoring them', () => {
    const load = () => parseContent('members.json', membersSchema, [{ name: 'Jon', instrument: 'Keys', boi: 'Hi' }])
    expect(load).toThrow('boi')
  })
})

describe('content rules', () => {
  it('requires https links', () => {
    const valid = (href: string) => socialLinksSchema.safeParse([{ label: 'X', href }]).success
    expect(valid('https://example.com')).toBe(true)
    expect(valid('http://example.com')).toBe(false)
    expect(valid('javascript:alert(1)')).toBe(false)
  })

  it('requires a YouTube video id rather than a link', () => {
    const valid = (id: string) =>
      videosSchema.safeParse({ featured: { id, title: 'T' }, playlistId: 'PLabc', subscribe: 'S' }).success
    expect(valid('4BiFoDGr-f8')).toBe(true)
    expect(valid('https://youtu.be/4BiFoDGr-f8')).toBe(false)
  })

  it('requires alt text, a prepared image path and unique ids on photos', () => {
    expect(photosSchema.safeParse([photo]).success).toBe(true)
    expect(photosSchema.safeParse([{ ...photo, alt: ' ' }]).success).toBe(false)
    expect(photosSchema.safeParse([{ ...photo, src: '/images/IMG 1.JPG' }]).success).toBe(false)
    expect(photosSchema.safeParse([photo, photo]).success).toBe(false)
    expect(photosSchema.safeParse([{ ...photo, width: undefined }]).success).toBe(false)
  })
})
