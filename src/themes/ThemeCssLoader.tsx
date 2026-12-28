'use client'

import React from 'react'

import dynamic from 'next/dynamic'

const DynamicCssLoader = (theme: string) =>
  dynamic(() => import(`./${theme}/CssLoader`), { ssr: false })

const StyleMapper = ({ theme }: { theme: string }) => {
  const CssLoader = DynamicCssLoader(theme)
  return React.createElement(CssLoader, null)
}

export default StyleMapper
