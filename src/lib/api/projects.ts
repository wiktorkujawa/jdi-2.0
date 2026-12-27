import { cacheLife, cacheTag } from 'next/cache'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { PROJECT_TYPES } from '@/utils/consts'

export const getProjects = async (type?: (typeof PROJECT_TYPES)[number] | null) => {
  'use cache'
  cacheLife({ stale: Infinity, revalidate: Infinity, expire: Infinity })
  cacheTag('projects-block')
  try {
    const payload = await getPayload({
      config: configPromise,
    })
    const whereClause = type ? { where: { type: { in: [type] } } } : {}

    const data = await payload.find({
      pagination: false,
      collection: 'projects',
      ...whereClause,
    })

    return data.docs
  } catch (error) {
    console.error('Error fetching projects:', error)
    return null
  }
}

export const getProjectBySlug = async (slug: string) => {
  try {
    const payload = await getPayload({
      config: configPromise,
    })
    const data = await payload.find({
      pagination: false,
      collection: 'projects',
      where: { slug: { equals: slug } },
    })
    return data.docs[0]
  } catch (error) {
    console.error('Error fetching project:', error)
    return null
  }
}
