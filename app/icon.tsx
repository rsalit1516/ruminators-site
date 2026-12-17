import { ImageResponse } from 'next/og'
import { LogoIconArt } from '@/components/brand/logo'

// 192 is a multiple of 48, which Google Search asks for; browsers scale it down for tabs.
export const size = { width: 192, height: 192 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(<LogoIconArt size={size.width} />, size)
}
