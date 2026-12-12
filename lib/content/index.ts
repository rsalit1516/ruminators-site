import type { z } from 'zod'
import bandJson from '@/content/band.json'
import contactJson from '@/content/contact.json'
import homeJson from '@/content/home.json'
import linksJson from '@/content/links.json'
import membersJson from '@/content/members.json'
import photosJson from '@/content/photos.json'
import videosJson from '@/content/videos.json'
import {
  bandSchema,
  contactSchema,
  homeSchema,
  membersSchema,
  parseContent,
  photosSchema,
  socialLinksSchema,
  videosSchema,
} from '@/lib/content/schema'

export type Band = z.output<typeof bandSchema>
export type Member = z.output<typeof membersSchema>[number]
export type SocialLink = z.output<typeof socialLinksSchema>[number]
export type ContactCopy = z.output<typeof contactSchema>
export type Videos = z.output<typeof videosSchema>
export type GalleryPhoto = z.output<typeof photosSchema>[number]
type HomeFile = z.output<typeof homeSchema>
export type HomeCopy = Omit<HomeFile, 'hero'> & {
  hero: Omit<HomeFile['hero'], 'collage'> & { collage: GalleryPhoto[] }
}

/** Swaps the photo ids a content file lists for the photos themselves. */
export function resolvePhotos(ids: string[], photos: GalleryPhoto[], usedIn: string): GalleryPhoto[] {
  return ids.map((id) => {
    const photo = photos.find((p) => p.id === id)
    if (!photo) throw new Error(`${usedIn} uses photo "${id}", which is not in content/photos.json`)
    return photo
  })
}

// The loaders are async, though the files are bundled, so a CMS can replace them without
// touching the pages that await them.

export async function getBand(): Promise<Band> {
  return parseContent('band.json', bandSchema, bandJson)
}

export async function getMembers(): Promise<Member[]> {
  return parseContent('members.json', membersSchema, membersJson)
}

export async function getSocialLinks(): Promise<SocialLink[]> {
  return parseContent('links.json', socialLinksSchema, linksJson)
}

export async function getContactCopy(): Promise<ContactCopy> {
  return parseContent('contact.json', contactSchema, contactJson)
}

export async function getVideos(): Promise<Videos> {
  return parseContent('videos.json', videosSchema, videosJson)
}

/** Gallery photos, in the order the file lists them. */
export async function getPhotos(): Promise<GalleryPhoto[]> {
  return parseContent('photos.json', photosSchema, photosJson)
}

export async function getHomeCopy(): Promise<HomeCopy> {
  const home = parseContent('home.json', homeSchema, homeJson)
  const collage = resolvePhotos(home.hero.collage, await getPhotos(), 'content/home.json')
  return { ...home, hero: { ...home.hero, collage } }
}
