import { MetadataRoute } from 'next'
import { availableYears } from './years'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://kanpo-downloader.github.io'
  
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    ...availableYears().map((year, i) => ({
      url: `${baseUrl}/${year}/`,
      lastModified: new Date(),
      changeFrequency: i === 0 ? 'daily' as const : 'yearly' as const,
      priority: 0.8,
    })),
  ]
}
