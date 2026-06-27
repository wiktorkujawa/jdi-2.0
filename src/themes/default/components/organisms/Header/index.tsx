import { Page } from '@/payload-types'

import { getHeaderData } from '@/lib/api/header'
import { CustomPage } from '@/utils/types'

import NavigationBar from '../../organisms/NavigationBar'

export const Header = async () => {
  const data = await getHeaderData()

  if (!data) {
    return null
  }

  const { page, pages } = data

  return (
    <header className="c-header fixed w-full top-0 z-50">
      <NavigationBar nav={[...(page as Page[]), ...(pages as CustomPage[])]} />
    </header>
  )
}
