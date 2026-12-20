import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Youssef Bastawisy, AI Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const background = '#0d0908'
// The main logo from the brand kit; its width divided by its height.
const LOGO_RATIO = 2.2772
const LOGO_WIDTH = 500

export default async function OGImage() {
  const photo = await readFile(join(process.cwd(), 'public/static/images/youssef-about.jpg'))
  const logo = await readFile(join(process.cwd(), 'public/static/brand/main-logo_on-dark.svg'))

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background,
        fontFamily: 'sans-serif',
        position: 'relative',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`data:image/jpeg;base64,${photo.toString('base64')}`}
        alt=""
        width={504}
        height={630}
        style={{ position: 'absolute', top: 0, right: 0 }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 506,
          height: 630,
          display: 'flex',
          backgroundImage: `linear-gradient(to right, ${background} 0%, rgba(13, 9, 8, 0) 45%)`,
        }}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          width: 760,
          padding: '0 72px',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/svg+xml;base64,${logo.toString('base64')}`}
          alt=""
          width={LOGO_WIDTH}
          height={Math.round(LOGO_WIDTH / LOGO_RATIO)}
        />
        <div style={{ color: '#45b0ee', fontSize: 38, marginTop: 40 }}>AI Engineer</div>
        <div style={{ color: '#b3aba3', fontSize: 28, lineHeight: 1.4, marginTop: 20 }}>
          Agents that plan, retrieve and use tools, from prototype to production
        </div>
      </div>
    </div>,
    { ...size }
  )
}
