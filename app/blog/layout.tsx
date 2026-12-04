import type { Metadata } from 'next'
import BlogDocument from '@/components/BlogDocument'

export const metadata: Metadata = { robots: { index: true, follow: true } }

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <BlogDocument lang="cs">{children}</BlogDocument>
}
