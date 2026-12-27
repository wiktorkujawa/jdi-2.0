import { cacheLife, cacheTag } from 'next/cache'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

export const getHeaderData = async () => {
  'use cache'
  cacheLife({ stale: Infinity, revalidate: Infinity, expire: Infinity })
  cacheTag('navigation')
  try {
    const payload = await getPayload({
      config: configPromise,
    })

    const data = await payload.findGlobal({
      slug: 'navigation',
      depth: 4,
      select: {
        page: true,
        pages: true,
      },
      populate: {
        pages: {
          subpages: true,
          slug: true,
          title: true,
        },
      },
    })

    return data
  } catch (error) {
    console.error('Error fetching header:', error)
    return null
  }
}
