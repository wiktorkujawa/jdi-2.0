import { cacheLife, cacheTag } from 'next/cache'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import type { Config1 } from '@/payload-types'

export const getThemeName = (config: Config1 | null | undefined): string => {
  const selectedTheme = config?.selectedTheme

  if (selectedTheme && typeof selectedTheme === 'object') {
    return selectedTheme.name || 'default'
  }

  return 'default'
}

export const getConfig = async () => {
  'use cache'
  cacheLife({ stale: Infinity, revalidate: Infinity, expire: Infinity })
  cacheTag('config')
  try {
    const payload = await getPayload({
      config: configPromise,
    })

    const data = await payload.findGlobal({
      slug: 'config',
    })

    return data
  } catch (error) {
    console.error('Error fetching config:', error)
    return null
  }
}
