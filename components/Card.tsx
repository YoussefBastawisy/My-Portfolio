import type { Project } from '@/data/projectsData'
import ProjectArt from './ProjectArt'
import Tag from './Tag'
import Link from './Link'

export default function Card({ project }: { project: Project }) {
  const { title, art, highlight, description, period, href, tags, achievements } = project
  const [name, subtitle] = title.split(': ')
  // The trace needs half the card; the smaller illustrations would float in that much space
  const columns = art === 'trace' ? 'lg:grid-cols-2' : 'lg:grid-cols-[2fr_3fr]'

  return (
    <article
      className={`grid h-full overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 ${columns}`}
    >
      <div className="border-b border-gray-200 bg-gray-100/70 lg:border-r lg:border-b-0 dark:border-gray-800 dark:bg-gray-950/60">
        <ProjectArt kind={art} />
      </div>

      <div className="flex flex-col p-6 sm:p-8">
        {period && <p className="text-sm text-gray-500 dark:text-gray-400">{period}</p>}
        <h3 className="font-display mt-2 text-3xl leading-tight font-medium tracking-tight">
          {name}
        </h3>
        {subtitle && <p className="mt-1 text-gray-600 dark:text-gray-300">{subtitle}</p>}

        <p className="mt-4 leading-relaxed text-pretty text-gray-600 dark:text-gray-400">
          {description}
        </p>

        <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-display text-primary-600 dark:text-primary-300 text-4xl font-medium tracking-tight">
            {highlight.value}
          </span>
          <span className="text-sm text-gray-600 dark:text-gray-400">{highlight.label}</span>
        </p>

        {achievements && (
          <ul className="mt-6 space-y-2 border-t border-gray-200 pt-6 text-sm leading-relaxed text-gray-600 dark:border-gray-800 dark:text-gray-400">
            {achievements.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
        )}

        {tags && (
          <div className="mt-auto flex flex-wrap gap-2 pt-7">
            {tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        )}

        {href && (
          <Link
            href={href}
            className="text-primary-600 dark:text-primary-300 mt-6 text-sm font-medium hover:underline"
          >
            View {name} on GitHub
          </Link>
        )}
      </div>
    </article>
  )
}
