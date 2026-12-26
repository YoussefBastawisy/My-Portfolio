import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import projectsData from '@/data/projectsData'

export const alt = 'Project by Youssef Bastawisy, AI Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// The main logo from the brand kit; its width divided by its height.
const LOGO_RATIO = 2.2772
const LOGO_WIDTH = 230

export function generateStaticParams() {
  return projectsData.map(({ slug }) => ({ slug }))
}

export default async function ProjectImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projectsData.find((item) => item.slug === slug)
  const logo = await readFile(join(process.cwd(), 'public/static/brand/main-logo_on-dark.svg'))

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#0d0908',
        fontFamily: 'sans-serif',
        padding: 72,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`data:image/svg+xml;base64,${logo.toString('base64')}`}
        alt=""
        width={LOGO_WIDTH}
        height={Math.round(LOGO_WIDTH / LOGO_RATIO)}
      />
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ color: '#f8f6f2', fontSize: 88, lineHeight: 1.05 }}>{project?.name}</div>
        <div style={{ color: '#b3aba3', fontSize: 36, marginTop: 18 }}>{project?.subtitle}</div>
        <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 48 }}>
          <div style={{ color: '#45b0ee', fontSize: 60 }}>{project?.highlight.value}</div>
          <div style={{ color: '#b3aba3', fontSize: 30, marginLeft: 24 }}>
            {project?.highlight.label}
          </div>
        </div>
      </div>
    </div>,
    { ...size }
  )
}
