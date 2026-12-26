import type { Project } from '@/data/projectsData'
import Link from './Link'
import ProjectArt from './ProjectArt'
import Tag from './Tag'

export default function Card({ project }: { project: Project }) {
  const { slug, name, subtitle, art, highlight, summary, company, date, tags } = project
  // The trace needs half the card; the smaller illustrations would float in that much space
  const isLead = art === 'trace'
  const columns = isLead ? 'lg:grid-cols-2' : 'lg:grid-cols-[2fr_3fr]'

  return (
    <article
      className={`group relative grid h-full overflow-hidden rounded-2xl border border-gray-200 bg-white transition-colors duration-200 hover:border-gray-400 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-600 ${columns}`}
    >
      <div className="border-b border-gray-200 bg-gray-100/70 lg:border-r lg:border-b-0 dark:border-gray-800 dark:bg-gray-950/60">
        <ProjectArt kind={art} />
      </div>

      <div className="flex flex-col p-6 sm:p-8">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {company}, {date}
        </p>
        <h2 className="font-display mt-2 text-3xl leading-tight font-medium tracking-tight">
          {/* The link covers the whole card, so it is one large target with one clear name */}
          <Link
            href={`/projects/${slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {name}
          </Link>
        </h2>
        {subtitle && <p className="mt-1 text-gray-600 dark:text-gray-300">{subtitle}</p>}

        <p className="mt-4 leading-relaxed text-pretty text-gray-600 dark:text-gray-400">
          {summary}
        </p>

        <p className="mt-auto flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-6">
          <span
            className={`font-display text-primary-600 dark:text-primary-300 font-medium tracking-tight ${
              isLead ? 'text-4xl lg:text-7xl' : 'text-4xl'
            }`}
          >
            {highlight.value}
          </span>
          <span className="text-sm text-gray-600 dark:text-gray-400">{highlight.label}</span>
        </p>

        <div className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 3).map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
          <span
            aria-hidden
            className="flex items-center gap-2 text-sm font-medium whitespace-nowrap"
          >
            How it works
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </article>
  )
}
