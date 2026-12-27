import { cacheLife, cacheTag } from 'next/cache'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

export const getFooterData = async () => {
  'use cache'
  cacheLife({ stale: Infinity, revalidate: Infinity, expire: Infinity })
  cacheTag('footer')
  try {
    const payload = await getPayload({
      config: configPromise,
    })

    const data = await payload.findGlobal({
      slug: 'footer',
    })

    return data
  } catch (error) {
    console.error('Error fetching footer:', error)
    return null
  }
}
