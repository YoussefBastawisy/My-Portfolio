import AgentLoop from '@/components/AgentLoop'
import Button from '@/components/Button'
import ContactCta from '@/components/ContactCta'
import Image from '@/components/Image'
import SectionHeading from '@/components/SectionHeading'
import Services from '@/components/Services'
import SocialIcon from '@/components/social-icons'
import experience from '@/data/experience'
import siteMetadata from '@/data/siteMetadata'

export default function Home() {
  const [firstName, lastName] = siteMetadata.author.split(' ')
  const currentRoles = experience.filter((role) => role.current)

  return (
    <>
      {/* Hero. Stays dark in both themes, because the portrait fades into it. */}
      <section className="dark relative isolate bg-gray-950 text-gray-100">
        <div
          aria-hidden
          className="absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-gray-950"
        />
        <div className="hero-photo relative -z-10 -mx-5 h-[26rem] sm:-mx-8 sm:h-[34rem] lg:absolute lg:inset-y-0 lg:right-[calc(50%-50vw)] lg:mx-0 lg:h-auto lg:w-[62vw] lg:max-w-[68rem]">
          <Image
            src="/static/images/youssef-portrait.jpg"
            alt={`Portrait of ${siteMetadata.author}`}
            fill
            priority
            quality={88}
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-cover object-[50%_45%] sm:object-[50%_32%] lg:object-[50%_34%]"
          />
        </div>

        <div className="-mt-24 flex flex-col justify-center pb-16 lg:mt-0 lg:min-h-[calc(100svh-4rem)] lg:max-w-[38rem] lg:py-10">
          <p className="rise text-gray-300">AI Engineer, Egypt</p>
          <h1
            className="rise font-display mt-4 -ml-[0.04em] text-[clamp(3.5rem,17vw,6.5rem)] leading-[0.9] font-medium tracking-[-0.035em] lg:mt-6 lg:text-[clamp(5.5rem,9.4vw,8.25rem)]"
            style={{ animationDelay: '80ms' }}
          >
            <span className="block">{firstName} </span>
            <span className="block">{lastName}</span>
          </h1>
          <p
            className="rise mt-7 max-w-lg text-lg leading-relaxed text-pretty text-gray-300 sm:text-xl sm:leading-relaxed lg:max-w-md"
            style={{ animationDelay: '160ms' }}
          >
            I build AI agents that plan, retrieve and use tools, and I take them from prototype to
            live production services.
          </p>
          <div
            className="rise mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: '240ms' }}
          >
            <Button href="/projects">See the work</Button>
            <Button href="/contact" variant="secondary">
              Get in touch
            </Button>
            <div className="flex items-center">
              <SocialIcon kind="github" href={siteMetadata.github} size={5} />
              <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size={5} />
            </div>
          </div>
        </div>
      </section>

      <AgentLoop />

      <Services />

      {/* Current roles */}
      <section className="py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading title="Where I work now" />
          <Button href="/about" variant="secondary">
            Full background
          </Button>
        </div>
        <ul className="mt-12 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
          {currentRoles.map((role) => (
            <li
              key={role.company}
              className="grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[1fr_1fr_auto] sm:items-baseline"
            >
              <span className="font-display text-2xl font-medium tracking-tight">
                {role.company}
              </span>
              <span className="text-gray-600 dark:text-gray-400">{role.title}</span>
              <span className="text-sm text-gray-500 tabular-nums dark:text-gray-400">
                {role.period}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <ContactCta />
    </>
  )
}
