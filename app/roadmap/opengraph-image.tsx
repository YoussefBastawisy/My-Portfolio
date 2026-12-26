import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import phases, { edition } from '@/data/roadmap'

export const alt = `AI Engineer Roadmap ${edition.year} by Youssef Bastawisy`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// The main logo from the brand kit; its width divided by its height.
const LOGO_RATIO = 2.2772
const LOGO_WIDTH = 230

export default async function RoadmapImage() {
  const logo = await readFile(join(process.cwd(), 'public/static/brand/main-logo_on-dark.svg'))

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        background: '#0d0908',
        fontFamily: 'sans-serif',
        padding: 72,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/svg+xml;base64,${logo.toString('base64')}`}
          alt=""
          width={LOGO_WIDTH}
          height={Math.round(LOGO_WIDTH / LOGO_RATIO)}
        />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ color: '#f8f6f2', fontSize: 84, lineHeight: 1.05 }}>AI Engineer</div>
          <div style={{ color: '#f8f6f2', fontSize: 84, lineHeight: 1.05 }}>Roadmap</div>
          <div
            style={{ color: '#45b0ee', fontSize: 84, lineHeight: 1.05 }}
          >{`${edition.year}`}</div>
          <div style={{ color: '#b3aba3', fontSize: 30, marginTop: 28 }}>
            {`${phases.length} phases, ${phases.length} projects`}
          </div>
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: 480,
        }}
      >
        {phases.map((phase) => (
          <div
            key={phase.number}
            style={{
              display: 'flex',
              alignItems: 'center',
              borderTop: '1px solid #3a332e',
              paddingTop: 14,
              fontSize: 32,
            }}
          >
            <div style={{ color: '#45b0ee', width: 52 }}>{`${phase.number}`}</div>
            <div style={{ color: '#f8f6f2' }}>{phase.title}</div>
          </div>
        ))}
      </div>
    </div>,
    { ...size }
  )
}
