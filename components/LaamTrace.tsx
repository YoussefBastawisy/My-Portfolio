'use client'

import { motion } from 'framer-motion'

interface Span {
  step: string
  detail: string
  /** Position on the track, in percent. Shows order, not measured time. */
  start: number
  width: number
  accent?: boolean
}

const groups: { name: string; spans: Span[] }[] = [
  {
    name: 'Ingest',
    spans: [
      { step: 'Extract', detail: 'Tesseract OCR, 47 PDFs', start: 0, width: 36 },
      { step: 'Chunk', detail: 'semantic, 2,800 chunks', start: 36, width: 28 },
      { step: 'Index', detail: 'TEI to Qdrant', start: 64, width: 36 },
    ],
  },
  {
    name: 'Answer',
    spans: [
      { step: 'Embed', detail: 'TEI', start: 0, width: 14 },
      { step: 'Search', detail: 'Qdrant', start: 14, width: 18 },
      { step: 'Rerank', detail: 'cross-encoder, hit@8 0.96', start: 32, width: 20, accent: true },
      { step: 'Generate', detail: 'vLLM on a Tesla T4', start: 52, width: 48 },
      { step: 'Stream', detail: 'Arabic over SSE', start: 58, width: 42 },
    ],
  },
]

export default function LaamTrace() {
  let order = 0

  return (
    <figure className="flex h-full flex-col justify-center gap-7 p-6 sm:p-8">
      {groups.map((group) => (
        <div key={group.name}>
          <div className="border-b border-gray-200 pb-2 text-sm font-medium dark:border-gray-800">
            {group.name}
          </div>
          <ol className="mt-3 space-y-2.5">
            {group.spans.map((span) => {
              const delay = 0.15 + order++ * 0.11
              return (
                <li
                  key={span.step}
                  className="grid grid-cols-[minmax(0,11rem)_minmax(0,1fr)] items-center gap-4"
                >
                  <div className="leading-tight">
                    <div className="text-sm">{span.step}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-gray-500 dark:text-gray-400">
                      {span.detail}
                    </div>
                  </div>
                  <div className="relative h-3 rounded-full bg-gray-200/60 dark:bg-gray-800/60">
                    <motion.div
                      className={`absolute inset-y-0 origin-left rounded-full ${
                        span.accent
                          ? 'bg-primary-500 dark:bg-primary-400'
                          : 'bg-gray-400 dark:bg-gray-500'
                      }`}
                      style={{ left: `${span.start}%`, width: `${span.width}%` }}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      ))}
      <figcaption className="text-xs text-gray-500 dark:text-gray-400">
        How Laam answers a question. Bars show the order of steps, not measured time.
      </figcaption>
    </figure>
  )
}
