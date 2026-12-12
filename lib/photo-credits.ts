/** One credit line for a group of photos, naming each photographer once; null if none is credited. */
export function formatPhotoCredits(photos: { credit?: string }[]): string | null {
  const names = [...new Set(photos.flatMap((p) => (p.credit ? [p.credit] : [])))]
  if (names.length === 0) return null
  // Don't attribute an uncredited photo to the photographers named.
  if (photos.some((p) => !p.credit)) names.push('others')
  const list = new Intl.ListFormat('en-US', { type: 'conjunction' }).format(names)
  return `${photos.length === 1 ? 'Photo' : 'Photos'}: ${list}`
}
