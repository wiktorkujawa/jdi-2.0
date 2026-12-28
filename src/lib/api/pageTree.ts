import { Page } from '@/payload-types'

const isDirectChildSlug = (parentSlug: string, childSlug: string) => {
  const prefix = `${parentSlug}/`

  if (!childSlug.startsWith(prefix)) {
    return false
  }

  return !childSlug.slice(prefix.length).includes('/')
}

export const attachSubpagesFromSlugs = (
  page: Page,
  allPages: Page[] & { subpages?: Page[] },
): Page & { subpages?: Page[] } => {
  if (!page.slug) {
    return page
  }

  const subpages = allPages
    .filter((candidate) => candidate.slug && isDirectChildSlug(page.slug as string, candidate.slug))
    .map((child) => attachSubpagesFromSlugs(child, allPages))

  return {
    ...page,
    subpages,
  }
}
