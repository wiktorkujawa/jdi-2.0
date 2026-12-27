import { revalidateTag } from 'next/cache'

import { CollectionAfterChangeHook } from 'payload'

import { Project } from '@/payload-types'

export const revalidateProject: CollectionAfterChangeHook<Project> = async () => {
  revalidateTag('projects-list', { expire: 0 })
  revalidateTag('projects-block', { expire: 0 })
}
