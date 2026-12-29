import { revalidatePath, revalidateTag } from 'next/cache'

import { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { Page } from '@/payload-types'

import { formatSlug } from '@/utils/formatSlug'

const revalidatePageCaches = (path: string) => {
  revalidatePath(path)
  revalidatePath('/sitemap.xml')
  revalidateTag('navigation', {
    expire: 0,
  })
}

export const revalidatePage: CollectionAfterChangeHook<Page> = ({
  doc,
  previousDoc,
  operation,
  req: { context },
}) => {
  if (!context.disableRevalidate) {
    const path = formatSlug(doc.slug || '')
    revalidatePageCaches(path)

    if (operation === 'update') {
      const previousPath = formatSlug(previousDoc.slug || '')
      if (previousPath !== path) {
        revalidatePath(previousPath)
      }
    }
  }

  return doc
}

export const revalidatePageDelete: CollectionAfterDeleteHook<Page> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    revalidatePageCaches(formatSlug(doc.slug || ''))
  }

  return doc
}
