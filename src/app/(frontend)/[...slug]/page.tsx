import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getConfig, getThemeName } from '@/lib/api/config'
import { getPageData, getPagesData } from '@/lib/api/pages'
import DynamicTemplateComponent from '@/themes/TemplateResolver'
import { generateMeta } from '@/utils/generateMetadata'

export async function generateStaticParams() {
  try {
    const pagesData = await getPagesData()
    if (!pagesData) {
      return []
    }
    const pagesCollection = pagesData.docs

    const params = pagesCollection.map((page) => ({ slug: page.slug?.split('/') || [] }))
    return params
  } catch (error) {
    console.error('Error generating static params:', error)
    return []
  }
}

type Props = {
  params: Promise<{ slug: string[] }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params

  const pageData = await getPageData(slug.join('/'))
  if (!pageData) {
    return notFound()
  }
  const { meta } = pageData

  return generateMeta(meta, slug.join('/'))
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params

  const config = await getConfig()

  const themeName = getThemeName(config)

  const pageData = await getPageData(slug.join('/'))

  if (!pageData) {
    return notFound()
  }

  return <DynamicTemplateComponent theme={themeName} templateType="PageTemplate" data={pageData} />
}
