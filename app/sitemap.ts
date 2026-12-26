import { MetadataRoute } from 'next'
import projectsData from '@/data/projectsData'
import siteMetadata from '@/data/siteMetadata'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/about',
    '/projects',
    ...projectsData.map((project) => `/projects/${project.slug}`),
    '/roadmap',
    '/contact',
  ]

  return paths.map((path) => ({ url: `${siteMetadata.siteUrl}${path}` }))
}
