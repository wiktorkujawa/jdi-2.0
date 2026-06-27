import configPromise from '@payload-config'
import { getPayload, type Payload } from 'payload'

import { STATIC_PAGES } from '@/utils/consts'

type FindArgs = Parameters<Payload['find']>[0]

const findArgs = {
  collection: 'pages',
  select: {
    slug: true,
  },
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
} satisfies FindArgs

export const GET = async () => {
  try {
    const payload = await getPayload({
      config: configPromise,
    })

    const data = await payload.find(findArgs)

    const pageCount = data.totalPages;
    const pageSize = data.totalDocs > data.limit ? data.limit : data.totalDocs;

    const allPages = data.docs;

    if (pageCount > 1) {
      const fetchPromises = [];
      for (let i = 2; i <= pageCount; i++) {
        fetchPromises.push(payload.find({...findArgs, page: i, limit: pageSize }));
      }
      const additionalPages = await Promise.all(fetchPromises);
      additionalPages.forEach((page) => {
        allPages.concat(page.docs);
      });
    }



    const allSlugs = allPages.map((page) => page.slug)
    const allSlugsParams = allSlugs.map((slug) => ({ slug: slug?.split('/') }))

    return Response.json(allSlugsParams)
  } catch (error) {
    console.error('Error fetching all slugs:', error)
    return Response.json({ error: 'Error fetching all slugs' }, { status: 500 })
  }
}
