'use client'

import { useEffect, useState } from 'react'

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const update = () => setIsVisible(window.scrollY > 600)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <button
      type="button"
      // No behavior given, so this follows the smooth scrolling set in CSS, or jumps if the
      // visitor prefers reduced motion
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Scroll to top"
      className={`fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 bg-gray-50/90 text-gray-700 backdrop-blur transition duration-200 hover:border-gray-900 hover:text-gray-950 dark:border-gray-700 dark:bg-gray-950/90 dark:text-gray-300 dark:hover:border-gray-300 dark:hover:text-white ${
        isVisible ? '' : 'invisible translate-y-2 opacity-0'
      }`}
    >
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M12 19V5m0 0-6 6m6-6 6 6"
        />
      </svg>
    </button>
  )
}
