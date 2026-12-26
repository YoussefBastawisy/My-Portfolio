import Button from '@/components/Button'
import Link from '@/components/Link'
import PhaseNav from '@/components/PhaseNav'
import SectionHeading from '@/components/SectionHeading'
import phases, { edition, tips } from '@/data/roadmap'

const textLink =
  'text-primary-600 dark:text-primary-300 font-medium underline decoration-current/30 underline-offset-4 hover:decoration-current'

const phaseId = (number: number) => `phase-${number}`

const topics = phases.flatMap((phase) => phase.categories.flatMap((category) => category.topics))
const resourceCount = topics.flatMap((topic) => topic.resources).length

export default function Roadmap() {
  return (
    <>
      <section className="pt-14 pb-16 lg:pt-20 lg:pb-20">
        <SectionHeading
          as="h1"
          title={`AI Engineer Roadmap ${edition.year}`}
          description="How to go from your first line of Python to shipping AI agents that people use. Every phase ends with a project, because building is how you learn this."
        />
        <p className="mt-6 text-gray-500 dark:text-gray-400">
          {phases.length} phases, {phases.length} projects, {topics.length} topics and{' '}
          {resourceCount} resources. Updated {edition.updated}.
        </p>
      </section>

      <div className="grid gap-14 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <PhaseNav
            phases={phases.map(({ number, title }) => ({ id: phaseId(number), number, title }))}
          />
        </div>

        <div className="space-y-16">
          {phases.map((phase) => (
            <section
              key={phase.number}
              id={phaseId(phase.number)}
              aria-labelledby={`${phaseId(phase.number)}-title`}
              className="scroll-mt-24"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h2
                  id={`${phaseId(phase.number)}-title`}
                  className="font-display text-4xl leading-tight font-medium tracking-tight sm:text-5xl"
                >
                  <span className="text-primary-600 dark:text-primary-300 mr-4">
                    {phase.number}
                  </span>
                  {phase.title}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">{phase.duration}</p>
              </div>

              <div className="mt-6 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
                {phase.categories.map((category) => (
                  <div
                    key={category.name}
                    className="grid gap-x-8 gap-y-3 py-5 sm:grid-cols-[11rem_1fr]"
                  >
                    <div className="flex items-baseline justify-between gap-4 sm:block">
                      <h3 className="font-medium">{category.name}</h3>
                      <p className="text-sm text-gray-500 sm:mt-1 dark:text-gray-400">
                        {category.difficulty}
                      </p>
                    </div>
                    <div className="space-y-5">
                      {category.topics.map((topic) => (
                        <div key={topic.name}>
                          <h4 className="font-display text-xl leading-tight font-medium tracking-tight">
                            {topic.name}
                          </h4>
                          <p className="mt-1.5 text-pretty text-gray-600 dark:text-gray-400">
                            {topic.subtopics.join(', ')}
                          </p>
                          <ul className="mt-1 flex flex-wrap gap-x-6">
                            {topic.resources.map((resource) => (
                              <li key={resource.link}>
                                <Link
                                  href={resource.link}
                                  className={`inline-flex min-h-9 items-center text-sm ${textLink}`}
                                >
                                  {resource.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                <h3 className="font-display text-2xl leading-tight font-medium tracking-tight">
                  <span className="text-primary-600 dark:text-primary-300">Build: </span>
                  {phase.project.title}
                </h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-pretty text-gray-600 dark:text-gray-400">
                  {phase.project.text}
                </p>
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className="mt-20 grid gap-12 border-t border-gray-200 py-16 lg:mt-28 lg:grid-cols-3 lg:gap-12 lg:py-24 dark:border-gray-800">
        {tips.map((group) => (
          <div key={group.title}>
            <h2 className="font-display text-3xl font-medium tracking-tight">{group.title}</h2>
            <ul className="mt-6 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
              {group.items.map((item) => (
                <li key={item} className="py-3.5 leading-relaxed text-gray-600 dark:text-gray-400">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="border-t border-gray-200 py-16 lg:py-24 dark:border-gray-800">
        <SectionHeading
          title="See where the road leads"
          description="The projects show these pieces working together in production."
        />
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="/projects">View my projects</Button>
          <Button href="/contact" variant="secondary">
            Get in touch
          </Button>
        </div>
      </section>
    </>
  )
}
