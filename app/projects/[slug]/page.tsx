import { notFound } from 'next/navigation'
import { genPageMetadata } from 'app/seo'
import Button from '@/components/Button'
import ContactCta from '@/components/ContactCta'
import JsonLd, { breadcrumbList } from '@/components/JsonLd'
import Link from '@/components/Link'
import ProjectArt from '@/components/ProjectArt'
import Reveal from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'
import Tag from '@/components/Tag'
import projectsData from '@/data/projectsData'
import siteMetadata from '@/data/siteMetadata'

interface Props {
  params: Promise<{ slug: string }>
}

// Only the projects in the data file exist; anything else is a 404
export const dynamicParams = false

export function generateStaticParams() {
  return projectsData.map(({ slug }) => ({ slug }))
}

const findProject = async (params: Props['params']) => {
  const { slug } = await params
  return projectsData.findIndex((project) => project.slug === slug)
}

export async function generateMetadata({ params }: Props) {
  const project = projectsData[await findProject(params)]
  if (!project) return {}
  const { name, subtitle, summary } = project
  return genPageMetadata({ title: subtitle ? `${name}: ${subtitle}` : name, description: summary })
}

const rule =
  'divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800'

export default async function ProjectPage({ params }: Props) {
  const index = await findProject(params)
  const project = projectsData[index]
  if (!project) notFound()

  const next = projectsData[(index + 1) % projectsData.length]
  const path = `/projects/${project.slug}`

  return (
    <>
      <JsonLd
        data={breadcrumbList([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
          { name: project.name, path },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.name,
          description: project.summary,
          url: `${siteMetadata.siteUrl}${path}`,
          keywords: project.tags.join(', '),
          author: { '@id': `${siteMetadata.siteUrl}/#person` },
        }}
      />

      <article>
        <header className="grid gap-10 pt-10 pb-12 lg:grid-cols-[7fr_4fr] lg:items-end lg:gap-20 lg:pt-14 lg:pb-16">
          <div>
            <Link
              href="/projects"
              className="-ml-1 inline-flex min-h-11 items-center gap-2 px-1 text-sm text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"
            >
              <span aria-hidden>←</span> All projects
            </Link>
            <h1 className="font-display mt-6 text-5xl leading-[1.02] font-medium tracking-tight text-balance sm:text-6xl lg:text-7xl">
              {project.name}
            </h1>
            {project.subtitle && (
              <p className="mt-3 text-xl text-gray-600 dark:text-gray-300">{project.subtitle}</p>
            )}
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-gray-600 dark:text-gray-400">
              {project.description}
            </p>
          </div>
          <div className="border-l-2 border-gray-200 pl-6 dark:border-gray-800">
            <p className="font-display text-primary-600 dark:text-primary-300 text-6xl leading-none font-medium tracking-tight">
              {project.highlight.value}
            </p>
            <p className="mt-3 text-gray-600 dark:text-gray-400">{project.highlight.label}</p>
            <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
              {project.company}, {project.date}
            </p>
          </div>
        </header>

        <Reveal className="rounded-2xl border border-gray-200 bg-gray-100/70 dark:border-gray-800 dark:bg-gray-900/50">
          <div className="mx-auto max-w-3xl">
            <ProjectArt kind={project.art} />
          </div>
        </Reveal>

        <section className="grid gap-10 py-16 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:py-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading title="How it works" />
          </div>
          <ol className={rule}>
            {project.steps.map((step) => (
              <li key={step.title} className="py-7">
                <h3 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed text-pretty text-gray-600 dark:text-gray-400">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid gap-10 pb-16 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:pb-24">
          <SectionHeading title="Details" />
          <dl className={rule}>
            {project.details.map((detail) => (
              <div
                key={detail.title}
                className="grid gap-x-3 gap-y-1 py-5 sm:grid-cols-[12rem_1fr]"
              >
                <dt className="font-medium">{detail.title}</dt>
                <dd className="leading-relaxed text-gray-600 dark:text-gray-400">{detail.text}</dd>
              </div>
            ))}
            <div className="grid gap-3 py-5 sm:grid-cols-[12rem_1fr]">
              <dt className="font-medium">Built with</dt>
              <dd className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </dd>
            </div>
          </dl>
        </section>
      </article>

      <nav
        aria-label="More projects"
        className="flex flex-wrap items-center justify-between gap-6 border-t border-gray-200 py-10 dark:border-gray-800"
      >
        <Link href={`/projects/${next.slug}`} className="group">
          <span className="text-sm text-gray-500 dark:text-gray-400">Next project</span>
          <span className="font-display mt-1 flex items-center gap-3 text-3xl font-medium tracking-tight">
            {next.name}
            <span
              aria-hidden
              className="font-sans text-2xl transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </Link>
        <Button href="/projects" variant="secondary">
          All projects
        </Button>
      </nav>

      <ContactCta />
    </>
  )
}
