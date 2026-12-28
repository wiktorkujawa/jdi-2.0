import { cacheLife, cacheTag } from 'next/cache'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { Page } from '@/payload-types'

import { attachSubpagesFromSlugs } from './pageTree'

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
          slug: true,
          title: true,
        },
      },
    })

    const navPages = ((data.page as Page[]) ?? []).filter(
      (item): item is Page => typeof item === 'object' && item !== null,
    )
    const navSlugs = navPages
      .map((item) => item.slug)
      .filter((slug): slug is string => Boolean(slug))

    const descendantPages =
      navSlugs.length > 0
        ? await payload.find({
            collection: 'pages',
            pagination: false,
            depth: 0,
            where: {
              or: navSlugs.map((slug) => ({
                slug: {
                  contains: `${slug}/`,
                },
              })),
            },
          })
        : { docs: [] as Page[] }

    const page = navPages.map((navPage) => attachSubpagesFromSlugs(navPage, descendantPages.docs))

    return { ...data, page: page }
  } catch (error) {
    console.error('Error fetching header:', error)
    return null
  }
}
