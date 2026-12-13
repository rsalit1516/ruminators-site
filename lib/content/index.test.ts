import { existsSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { describe, expect, it } from 'vitest'
import {
  getBand,
  getContactCopy,
  getHomeCopy,
  getMembers,
  getPhotos,
  getSocialLinks,
  getVideos,
  resolvePhotos,
} from '@/lib/content'

const photos = [
  { id: 'a', src: '/images/gallery/a.webp', alt: 'A', width: 4, height: 3 },
  { id: 'b', src: '/images/gallery/b.webp', alt: 'B', width: 4, height: 3 },
]

describe('resolvePhotos', () => {
  it('returns the photos in the order the ids are listed', () => {
    expect(resolvePhotos(['b', 'a'], photos, 'content/home.json').map((p) => p.alt)).toEqual(['B', 'A'])
  })

  it('names the missing id and the file that uses it', () => {
    expect(() => resolvePhotos(['nope'], photos, 'content/home.json')).toThrow(/content\/home\.json.*"nope"/)
  })
})

describe('the content files', () => {
  it('all load', async () => {
    const all = [getBand, getContactCopy, getHomeCopy, getMembers, getPhotos, getSocialLinks, getVideos]
    const loaded = await Promise.all(all.map((load) => load()))
    for (const content of loaded) expect(content).toBeTruthy()
  })

  it('only use photos that exist in public/', async () => {
    const memberPhotos = (await getMembers()).flatMap((m) => (m.photo ? [m.photo] : []))
    const missing = [...memberPhotos, ...(await getPhotos())]
      .map((p) => p.src)
      .filter((src) => !existsSync(path.join(process.cwd(), 'public', src)))
    expect(missing).toEqual([])
  })

  it('give each gallery photo its real size', async () => {
    const photos = await getPhotos()
    const real = await Promise.all(photos.map((p) => sharp(path.join(process.cwd(), 'public', p.src)).metadata()))
    expect(photos.map((p) => [p.id, p.width, p.height])).toEqual(
      photos.map((p, i) => [p.id, real[i].width, real[i].height]),
    )
  })

  it('contain no email addresses or phone numbers, since the repo is public', async () => {
    const everything = JSON.stringify(
      await Promise.all([getBand(), getContactCopy(), getHomeCopy(), getMembers(), getSocialLinks(), getVideos()]),
    )
    expect(everything).not.toMatch(/[\w.+-]+@[\w-]+\.\w+/)
    expect(everything).not.toMatch(/\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}/)
  })
})
