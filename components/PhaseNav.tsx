'use client'

import { useEffect, useState } from 'react'

interface PhaseNavProps {
  phases: { id: string; number: number; title: string }[]
}

/** Jump links for the roadmap. Marks the phase that is currently on screen. */
export default function PhaseNav({ phases }: PhaseNavProps) {
  const [current, setCurrent] = useState('')

  useEffect(() => {
    // The current phase is the last one whose top has passed a line 30% down the screen. The area
    // above that line is made very tall, so this also holds when the page jumps instead of scrolls.
    const passed = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) passed.add(target.id)
          else passed.delete(target.id)
        })
        setCurrent(phases.filter(({ id }) => passed.has(id)).at(-1)?.id ?? '')
      },
      { rootMargin: '100000px 0px -70% 0px' }
    )
    phases.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [phases])

  return (
    <nav aria-label="Roadmap phases">
      <ol className="grid border-t border-gray-200 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-1 dark:border-gray-800">
        {phases.map(({ id, number, title }) => (
          <li key={id} className="border-b border-gray-200 dark:border-gray-800">
            <a
              href={`#${id}`}
              aria-current={current === id ? 'location' : undefined}
              className={`flex min-h-11 items-baseline gap-4 py-2.5 ${
                current === id
                  ? 'text-gray-950 dark:text-white'
                  : 'text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'
              }`}
            >
              <span
                className={`font-display w-4 text-lg ${
                  current === id ? 'text-primary-600 dark:text-primary-300' : ''
                }`}
              >
                {number}
              </span>
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
