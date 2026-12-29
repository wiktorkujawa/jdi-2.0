import { MetadataRoute } from 'next'
import { cacheLife } from 'next/cache'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

const relativeLink = (link: string) => (link[0] == '/' ? link : `/${link}`)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  'use cache'
  cacheLife({ stale: Infinity, revalidate: Infinity, expire: Infinity })

  try {
    const payload = await getPayload({
      config: configPromise,
    })

    const data = await payload.find({
      collection: 'pages',
      pagination: false,
      select: {
        slug: true,
        updatedAt: true,
      },
    })

    if (!data) {
      return []
    }

    return data.docs.map(({ slug, updatedAt }) => ({
      url: process.env.NEXT_PUBLIC_APP_URL + relativeLink(slug || ''),
      lastModified: updatedAt,
      changeFrequency: 'monthly',
      priority: 1.0,
    })) as MetadataRoute.Sitemap
  } catch (error) {
    console.error('Error fetching pages:', error)
    return []
  }
}
