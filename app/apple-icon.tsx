import { ImageResponse } from 'next/og'
import { LogoIconArt } from '@/components/brand/logo'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(<LogoIconArt size={size.width} square />, size)
}
