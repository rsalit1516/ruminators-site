import { z } from 'zod'

const text = z.string().trim().min(1)
const httpsUrl = z.url({ protocol: /^https$/ })
const imagePath = z
  .string()
  .regex(/^\/images\/[a-z0-9/-]+\.webp$/, 'must look like /images/folder/name.webp (see docs/content.md)')

const pixels = z.int().positive()

const photoSchema = z.strictObject({
  src: imagePath,
  alt: text,
  credit: text.optional(),
})

const sectionCopySchema = z.strictObject({ heading: text, accent: text, body: text })

export const bandSchema = z.strictObject({
  name: text,
  tagline: text,
  region: text,
  intro: z.strictObject({ heading: text, paragraphs: z.array(text).min(1) }),
})

export const membersSchema = z
  .array(
    z.strictObject({
      name: text,
      instrument: text,
      photo: photoSchema.optional(),
      bio: text.optional(),
    }),
  )
  .min(1)

export const socialLinksSchema = z.array(z.strictObject({ label: text, href: httpsUrl })).min(1)

export const contactSchema = z.strictObject({ heading: text, body: text, booking: text, aside: text })

export const videosSchema = z.strictObject({
  featured: z.strictObject({
    id: z.string().regex(/^[\w-]{11}$/, 'must be the 11-character YouTube video id, not a link'),
    title: text,
  }),
  playlistId: z.string().regex(/^(PL|UU)[\w-]+$/, 'must be a YouTube playlist id starting with PL or UU'),
  subscribe: text,
})

export const photosSchema = z
  .array(
    photoSchema.extend({
      id: z.string().regex(/^[a-z0-9-]+$/, 'must be lowercase-with-dashes'),
      width: pixels,
      height: pixels,
    }),
  )
  .refine((photos) => new Set(photos.map((p) => p.id)).size === photos.length, 'photo ids must be unique')

export const homeSchema = z.strictObject({
  hero: z.strictObject({
    subline: text,
    body: text,
    collage: z.array(text).length(5, 'the collage takes exactly 5 photo ids'),
  }),
  band: sectionCopySchema,
  booking: sectionCopySchema,
})

/** Validates one content file; the error names the file and field so an editor can find the typo. */
export function parseContent<T extends z.ZodType>(file: string, schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data)
  if (!result.success) throw new Error(`content/${file} is invalid:\n${z.prettifyError(result.error)}`)
  return result.data
}
