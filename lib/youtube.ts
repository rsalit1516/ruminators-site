// youtube-nocookie.com sets no tracking cookies until the visitor presses play.
const EMBED_ORIGIN = 'https://www.youtube-nocookie.com/embed'

const PLAYER_PARAMS = { autoplay: '1', rel: '0' }

/** Player URL for one video, started on load (the visitor has already clicked play). */
export function videoEmbedUrl(videoId: string): string {
  return `${EMBED_ORIGIN}/${encodeURIComponent(videoId)}?${new URLSearchParams(PLAYER_PARAMS)}`
}

/** Player URL for a playlist; for an uploads playlist (UU…) the newest video plays first. */
export function playlistEmbedUrl(playlistId: string): string {
  return `${EMBED_ORIGIN}/videoseries?${new URLSearchParams({ list: playlistId, ...PLAYER_PARAMS })}`
}

/**
 * The 480×360 thumbnail, which every video has (larger sizes are missing on some uploads).
 * It is letterboxed to 4:3, so show it with object-cover in a 16:9 frame.
 */
export function thumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`
}

/** The channel page, opening YouTube's subscribe prompt. */
export function subscribeUrl(channelUrl: string): string {
  const url = new URL(channelUrl)
  url.searchParams.set('sub_confirmation', '1')
  return url.toString()
}
