import { MetadataRoute } from 'next'
import siteMetadata from '@/data/siteMetadata'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteMetadata.title,
    short_name: 'Youssef Bastawisy',
    description: siteMetadata.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0d0908',
    theme_color: '#006db4',
    icons: [
      { src: '/static/brand/app-icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/static/brand/app-icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
