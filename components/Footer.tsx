import Link from './Link'
import SocialIcon from './social-icons'
import headerNavLinks from '@/data/headerNavLinks'
import siteMetadata from '@/data/siteMetadata'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-gray-600 sm:px-8 md:flex-row md:items-center md:justify-between dark:text-gray-400">
        <p>
          © {new Date().getFullYear()} {siteMetadata.author}
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {headerNavLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="hover:text-gray-950 dark:hover:text-white"
            >
              {link.title}
            </Link>
          ))}
        </nav>
        <div className="-ml-2.5 flex items-center md:ml-0">
          <SocialIcon kind="mail" href={`mailto:${siteMetadata.email}`} size={5} />
          <SocialIcon kind="github" href={siteMetadata.github} size={5} />
          <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size={5} />
        </div>
      </div>
    </footer>
  )
}
