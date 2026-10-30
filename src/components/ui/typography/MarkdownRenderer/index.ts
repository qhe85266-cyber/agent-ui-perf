'use client'

import dynamic from 'next/dynamic'
import { createElement } from 'react'

const LazyMarkdown = dynamic(() => import('./MarkdownRenderer'), {
  ssr: false,
  loading: () =>
    createElement('span', {
      className: 'block h-6 w-32 animate-pulse rounded bg-background-secondary',
      role: 'status',
      'aria-label': '正在加载 Markdown / Loading Markdown'
    })
})

export default LazyMarkdown
