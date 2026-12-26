import Button from '@/components/Button'
import Card from '@/components/Card'
import ContactCta from '@/components/ContactCta'
import Reveal from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'
import projectsData from '@/data/projectsData'
import siteMetadata from '@/data/siteMetadata'

export default function Projects() {
  return (
    <>
      <section className="pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            as="h1"
            title="Projects"
            description="Production AI systems for legal, financial, government and enterprise work. The code is closed source, so each page explains how the system works instead."
          />
          <Button href={siteMetadata.github} variant="secondary">
            GitHub profile
          </Button>
        </div>

        <div className="mt-14 grid gap-6">
          {projectsData.map((project) => (
            <Reveal key={project.slug}>
              <Card project={project} />
            </Reveal>
          ))}
        </div>
      </section>
      <ContactCta />
    </>
  )
}
