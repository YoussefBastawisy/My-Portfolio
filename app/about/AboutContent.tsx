import Button from '@/components/Button'
import ContactCta from '@/components/ContactCta'
import Image from '@/components/Image'
import Reveal from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'
import SocialIcon from '@/components/social-icons'
import Tag from '@/components/Tag'
import experience from '@/data/experience'
import siteMetadata from '@/data/siteMetadata'
import skills from '@/data/skills'

const certificates = [
  { title: 'IBM Data Science Specialization', issuer: 'IBM' },
  { title: 'Machine Learning Using SAS Viya 3.5', issuer: 'SAS' },
  { title: 'Intermediate SQL Queries', issuer: 'DataCamp' },
  { title: 'Data Science & Advanced Analytics', issuer: 'Forage' },
]

const rule =
  'divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800'

export default function About() {
  return (
    <>
      <section className="grid gap-12 pt-14 pb-20 lg:grid-cols-[7fr_4fr] lg:gap-20 lg:pt-20 lg:pb-28">
        <div>
          <SectionHeading as="h1" title="I take agents from prototype to production." />
          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-pretty text-gray-600 dark:text-gray-400">
            <p>
              I&apos;m an AI engineer working on agentic systems: multi-agent orchestration,
              retrieval-augmented generation, structured outputs and tool use. I build agents end to
              end and ship them as reliable, observable products.
            </p>
            <p>
              Recently I built and deployed an Arabic RAG assistant that reaches a hit@8 of 0.96 on
              a self-hosted vLLM and Qdrant stack. I&apos;ve also shipped a market analyst covering
              400+ TASI stocks, a legal assistant over a guarded SQL database, and an agent that
              evaluates bids with structured outputs.
            </p>
            <p>
              My foundation is Python, machine learning and token-efficient agent design, backed by
              a degree in computer science and AI. I also teach: agentic AI at Kayfa Academy and
              data science at Arabian Academy.
            </p>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="/static/Youssef-Bastawisy-Resume.pdf">Download resume</Button>
            <Button href="/projects" variant="secondary">
              See the work
            </Button>
            <div className="flex items-center">
              <SocialIcon kind="github" href={siteMetadata.github} size={5} />
              <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size={5} />
            </div>
          </div>
        </div>

        <div className="order-first w-full max-w-56 overflow-hidden rounded-2xl sm:max-w-72 lg:order-none lg:max-w-none lg:self-start">
          <Image
            src="/static/images/youssef-about.jpg"
            alt={`Portrait of ${siteMetadata.author}`}
            width={720}
            height={900}
            sizes="(min-width: 1024px) 24rem, 18rem"
            priority
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      <section className="grid gap-12 py-16 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:py-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading title="Experience" />
        </div>
        <ol className={rule}>
          {experience.map((role) => (
            <li key={`${role.company}-${role.period}`} className="py-7">
              <Reveal>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="font-display text-2xl font-medium tracking-tight">
                    {role.company}
                  </h3>
                  <p className="text-sm text-gray-500 tabular-nums dark:text-gray-400">
                    {role.period}
                  </p>
                </div>
                <p className="mt-1">
                  {role.title}
                  <span className="text-gray-500 dark:text-gray-400">, {role.location}</span>
                </p>
                <p className="mt-3 max-w-2xl leading-relaxed text-gray-600 dark:text-gray-400">
                  {role.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-12 py-16 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:py-20">
        <SectionHeading title="Toolbox" />
        <dl className={rule}>
          {skills.map((group) => (
            <div key={group.label} className="grid gap-3 py-5 sm:grid-cols-[12rem_1fr]">
              <dt className="pt-1 text-sm font-medium">{group.label}</dt>
              <dd className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid gap-12 py-16 pb-24 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:py-20 lg:pb-28">
        <SectionHeading title="Education" />
        <div>
          <h3 className="font-display text-2xl font-medium tracking-tight">
            Pharos University in Alexandria
          </h3>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            B.Sc. in Computer Science &amp; Artificial Intelligence, majoring in Data Science. GPA
            3.8 out of 4.0.
          </p>
          <h3 className="mt-10 text-sm font-medium">Certificates</h3>
          <ul className={`mt-3 ${rule}`}>
            {certificates.map((certificate) => (
              <li key={certificate.title} className="flex justify-between gap-6 py-4">
                <span>{certificate.title}</span>
                <span className="text-gray-500 dark:text-gray-400">{certificate.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta />
    </>
  )
}
