import { ReactNode } from 'react'
import Link from './Link'

interface ButtonProps {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
  className?: string
}

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium whitespace-nowrap'

export const buttonStyles = {
  primary: `${base} bg-gray-950 text-gray-50 hover:bg-gray-700 dark:bg-gray-100 dark:text-gray-950 dark:hover:bg-white`,
  secondary: `${base} border border-gray-300 text-gray-900 hover:border-gray-900 dark:border-gray-700 dark:text-gray-100 dark:hover:border-gray-300`,
}

export default function Button({
  href,
  children,
  variant = 'primary',
  className = '',
}: ButtonProps) {
  const styles = `${buttonStyles[variant]} ${className}`

  if (href.startsWith('mailto:')) {
    return (
      <a href={href} className={styles}>
        {children}
      </a>
    )
  }

  // Static files open in a new tab instead of going through the router
  if (href.startsWith('/static/')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={styles}>
      {children}
    </Link>
  )
}
