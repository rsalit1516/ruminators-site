import type { MetadataRoute } from 'next'
import { robotsConfig } from '@/lib/indexing'

export default function robots(): MetadataRoute.Robots {
  return robotsConfig()
}
