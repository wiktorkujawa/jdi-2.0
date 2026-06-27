import type { PayloadRequest } from 'payload'

import { IMAGE_EXTENSIONS, RAW_EXTENSIONS, VIDEO_EXTENSIONS } from './consts'

export const getResourceType = (ext: string): string => {
  if (VIDEO_EXTENSIONS.includes(ext)) return 'video'
  if (IMAGE_EXTENSIONS.includes(ext)) return 'image'
  if (RAW_EXTENSIONS.includes(ext)) return 'raw'
  return 'auto' // Default to auto for unknown types
}

const isHomepageSlug = (value: string | null | undefined): boolean =>
  value === null || value === undefined || value === ''

export const validatePageSlug = async (
  value: string | null | undefined,
  { req, id }: { req: PayloadRequest; id?: string | number },
): Promise<true | string> => {
  if (isHomepageSlug(value)) {
    const existingHomepage = await req.payload.find({
      collection: 'pages',
      where: {
        and: [
          {
            or: [
              { slug: { equals: '' } },
              { slug: { equals: null } },
              { slug: { exists: false } },
            ],
          },
          ...(id ? [{ id: { not_equals: id } }] : []),
        ],
      },
      limit: 1,
    })

    if (existingHomepage.docs.length > 0) {
      return 'A homepage already exists. Only one page can have an empty slug.'
    }

    return true
  }

  if (typeof value === 'string') {
    return /^([^/].*[^/])$/.test(value)
      ? true
      : 'Slug must start and end with a letter or number, and not contain slashes at the beginning or end'
  }

  return 'Invalid slug format'
}

export const validateSlug = (value: string | null | undefined): true | string => {
  if (value === null || value === undefined) {
    return true // Allow empty/null values
  }
  if (typeof value === 'string') {
    return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
      ? true
      : 'Slug must contain only lowercase letters, numbers, and hyphens'
  }
  return 'Invalid slug format'
}
