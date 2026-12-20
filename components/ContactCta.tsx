import siteMetadata from '@/data/siteMetadata'
import Button from './Button'
import Reveal from './Reveal'

export default function ContactCta() {
  return (
    <section className="border-t border-gray-200 py-20 lg:py-28 dark:border-gray-800">
      <Reveal>
        <h2 className="font-display max-w-3xl text-5xl leading-[1.02] font-medium tracking-tight text-balance sm:text-6xl lg:text-7xl">
          Have an agent to ship? Let&apos;s talk.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
          Tell me what you&apos;re building and where it&apos;s stuck, and I&apos;ll get back to
          you.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={`mailto:${siteMetadata.email}`}>{siteMetadata.email}</Button>
          <Button href="/static/Youssef-Bastawisy-Resume.pdf" variant="secondary">
            Download resume
          </Button>
        </div>
      </Reveal>
    </section>
  )
}
