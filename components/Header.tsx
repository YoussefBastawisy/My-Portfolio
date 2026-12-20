'use client'

import { usePathname } from 'next/navigation'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import { LogoName, LogoSymbol } from './BrandLogo'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'

const Header = () => {
  const pathname = usePathname()
  const isActive = (href: string) => pathname.startsWith(href)

  return (
    <header
      className={`z-50 w-full border-b border-gray-200/70 bg-gray-50/85 backdrop-blur-md dark:border-gray-800/60 dark:bg-gray-950/80 ${
        siteMetadata.stickyNav ? 'sticky top-0' : ''
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          aria-label={`${siteMetadata.headerTitle}, home`}
          className="flex shrink-0 items-center"
        >
          <LogoSymbol className="h-[37px] w-auto sm:hidden" />
          <LogoName className="hidden h-[22px] w-auto sm:block" />
        </Link>

        <div className="flex items-center gap-2">
          <nav aria-label="Main" className="hidden items-center md:flex">
            {headerNavLinks
              .filter((link) => link.href !== '/')
              .map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={`px-3.5 py-2 text-sm ${
                    isActive(link.href)
                      ? 'text-gray-950 dark:text-white'
                      : 'text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'
                  }`}
                >
                  {link.title}
                </Link>
              ))}
          </nav>

          <a
            href="/static/Youssef-Bastawisy-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-2 hidden rounded-full border border-gray-300 px-4 py-2 text-sm hover:border-gray-900 md:inline-block dark:border-gray-700 dark:hover:border-gray-300"
          >
            Resume
          </a>

          <ThemeSwitch />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}

export default Header
