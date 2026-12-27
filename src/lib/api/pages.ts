import { cacheLife, cacheTag } from 'next/cache'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { STATIC_PAGES } from '@/utils/consts'

export const getPageData = async (slug?: string) => {
  'use cache'
  cacheLife({ stale: Infinity, revalidate: Infinity, expire: Infinity })
  try {
    const payload = await getPayload({
      config: configPromise,
    })

    const whereClause = slug
      ? {
          slug: {
            equals: slug,
          },
        }
      : {
          slug: {
            exists: false,
          },
        }

    const data = await payload.find({
      collection: 'pages',
      where: whereClause,
    })
    return data.docs[0]
  } catch (error) {
    console.error('Error fetching page:', error)
    return null
  }
}

export const getSitemapData = async () => {
  'use cache'
  cacheLife({ stale: Infinity, revalidate: Infinity, expire: Infinity })
  cacheTag('sitemap')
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

    return data
  } catch (error) {
    console.error('Error fetching pages:', error)
    return null
  }
}

// aka top-level pages
export const getPagesData = async () => {
  try {
    const payload = await getPayload({
      config: configPromise,
    })

    const data = await payload.find({
      collection: 'pages',
      pagination: false,
      where: {
        and: [
          {
            slug: {
              exists: true,
            },
          },
          {
            slug: {
              not_equals: null,
            },
          },
          {
            slug: {
              not_in: STATIC_PAGES,
            },
          },
        ],
      },
      select: {
        slug: true,
        updatedAt: true,
      },
    })

    return data
  } catch (error) {
    console.error('Error fetching pages:', error)
    return null
  }
}
