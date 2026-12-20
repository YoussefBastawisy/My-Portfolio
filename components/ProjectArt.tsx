import { ReactNode } from 'react'
import type { ProjectArtKind } from '@/data/projectsData'
import LaamTrace from './LaamTrace'

const line = 'stroke-gray-400 dark:stroke-gray-600'
const accentStroke = 'stroke-primary-500 dark:stroke-primary-400'
const softFill = 'fill-gray-300 dark:fill-gray-700'
const accentFill = 'fill-primary-500 dark:fill-primary-400'

const Pill = ({ children, active = false }: { children: ReactNode; active?: boolean }) => (
  <span
    className={`rounded-full border px-3 py-1.5 font-mono text-xs whitespace-nowrap ${
      active
        ? 'border-primary-500 text-primary-600 dark:border-primary-400 dark:text-primary-300'
        : 'border-gray-300 text-gray-600 dark:border-gray-700 dark:text-gray-400'
    }`}
  >
    {children}
  </span>
)

const Connector = () => (
  <span aria-hidden className="h-px w-4 bg-gray-300 sm:w-6 dark:bg-gray-700" />
)

/** The four chart types TasiBot can render */
const Charts = () => (
  <svg viewBox="0 0 340 90" fill="none" className="w-full max-w-sm" aria-hidden>
    <g className={softFill}>
      <rect x="6" y="48" width="10" height="30" rx="2" />
      <rect x="22" y="34" width="10" height="44" rx="2" />
      <rect x="54" y="26" width="10" height="52" rx="2" />
    </g>
    <rect x="38" y="14" width="10" height="64" rx="2" className={accentFill} />
    <path
      d="M96 66 L112 50 L126 58 L142 30 L158 18"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={accentStroke}
    />
    <path d="M94 78 H160" className={line} />
    <circle cx="220" cy="46" r="31" className={softFill} />
    <path d="M220 46 V15 A31 31 0 0 1 246.8 61.5 Z" className={accentFill} />
    <circle
      cx="302"
      cy="46"
      r="25"
      strokeWidth="12"
      className="stroke-gray-300 dark:stroke-gray-700"
    />
    <circle
      cx="302"
      cy="46"
      r="25"
      strokeWidth="12"
      pathLength="100"
      strokeDasharray="30 70"
      transform="rotate(-90 302 46)"
      className={accentStroke}
    />
  </svg>
)

/** Haseef's guard: only SELECT and WITH statements get through */
const Sql = () => (
  <ul className="w-full max-w-[17rem] space-y-2 font-mono text-xs">
    {[
      { keyword: 'SELECT', allowed: true },
      { keyword: 'WITH', allowed: true },
      { keyword: 'UPDATE', allowed: false },
      { keyword: 'DELETE', allowed: false },
    ].map(({ keyword, allowed }) => (
      <li
        key={keyword}
        className="flex items-center justify-between border-b border-gray-200 pb-2 last:border-0 dark:border-gray-800"
      >
        <span className={allowed ? '' : 'text-gray-500 line-through dark:text-gray-400'}>
          {keyword}
        </span>
        <span
          className={
            allowed ? 'text-primary-600 dark:text-primary-300' : 'text-gray-500 dark:text-gray-400'
          }
        >
          {allowed ? 'allowed' : 'blocked'}
        </span>
      </li>
    ))}
  </ul>
)

const Weights = () => (
  <div className="w-full max-w-sm">
    <div className="flex h-4 gap-1">
      <span className="bg-primary-500 dark:bg-primary-400 w-[34%] rounded-l-full" />
      <span className="w-[26%] bg-gray-400 dark:bg-gray-500" />
      <span className="w-[22%] bg-gray-300 dark:bg-gray-600" />
      <span className="flex-1 rounded-r-full bg-gray-200 dark:bg-gray-700" />
    </div>
    <div className="mt-3 flex justify-between font-mono text-xs text-gray-600 dark:text-gray-400">
      <span>weighted criteria</span>
      <span>sum = 100%</span>
    </div>
  </div>
)

const Loop = () => (
  <div className="flex flex-col items-center">
    <div className="flex items-center">
      <Pill active>plan</Pill>
      <Connector />
      <Pill>retrieve</Pill>
      <Connector />
      <Pill>act</Pill>
    </div>
    <svg viewBox="0 0 220 34" fill="none" className="w-56" aria-hidden>
      <path d="M196 4 V14 Q196 28 182 28 H38 Q24 28 24 14 V6" className={line} />
      <path d="M19 11 L24 5 L29 11" className={line} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
)

const SourceIndex = () => (
  <div className="flex flex-wrap items-center justify-center gap-y-3">
    <Pill>question</Pill>
    <Connector />
    <Pill active>source index</Pill>
    <Connector />
    <Pill>search</Pill>
  </div>
)

const art: Record<ProjectArtKind, () => ReactNode> = {
  trace: () => <LaamTrace />,
  charts: () => <Charts />,
  sql: () => <Sql />,
  weights: () => <Weights />,
  loop: () => <Loop />,
  index: () => <SourceIndex />,
}

export default function ProjectArt({ kind }: { kind: ProjectArtKind }) {
  if (kind === 'trace') return art.trace()

  return <div className="flex h-full min-h-52 items-center justify-center p-6">{art[kind]()}</div>
}
