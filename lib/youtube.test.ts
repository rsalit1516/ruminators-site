import { describe, expect, it } from 'vitest'
import { playlistEmbedUrl, subscribeUrl, thumbnailUrl, videoEmbedUrl } from './youtube'

describe('videoEmbedUrl', () => {
  it('plays the video on the no-cookie domain as soon as it loads', () => {
    expect(videoEmbedUrl('4BiFoDGr-f8')).toBe('https://www.youtube-nocookie.com/embed/4BiFoDGr-f8?autoplay=1&rel=0')
  })
})

describe('playlistEmbedUrl', () => {
  it('plays the playlist on the no-cookie domain', () => {
    expect(playlistEmbedUrl('UUevEnYLr0ZmlkEFoutC1GxA')).toBe(
      'https://www.youtube-nocookie.com/embed/videoseries?list=UUevEnYLr0ZmlkEFoutC1GxA&autoplay=1&rel=0',
    )
  })
})

describe('thumbnailUrl', () => {
  it('uses the thumbnail size every video has', () => {
    expect(thumbnailUrl('4BiFoDGr-f8')).toBe('https://i.ytimg.com/vi/4BiFoDGr-f8/hqdefault.jpg')
  })
})

describe('subscribeUrl', () => {
  it('opens the subscribe prompt on the channel page', () => {
    expect(subscribeUrl('https://www.youtube.com/channel/UCevEnYLr0ZmlkEFoutC1GxA')).toBe(
      'https://www.youtube.com/channel/UCevEnYLr0ZmlkEFoutC1GxA?sub_confirmation=1',
    )
  })

  it('keeps any query the channel link already has', () => {
    expect(subscribeUrl('https://www.youtube.com/@band?si=abc')).toBe(
      'https://www.youtube.com/@band?si=abc&sub_confirmation=1',
    )
  })
})
