import { genPageMetadata } from 'app/seo'
import JsonLd, { breadcrumbList } from '@/components/JsonLd'
import { edition } from '@/data/roadmap'
import RoadmapContent from './RoadmapContent'

export const metadata = genPageMetadata({
  title: `AI Engineer Roadmap ${edition.year}`,
  description: `A free AI engineer roadmap for ${edition.year}: seven phases, each ending in a project, from Python and software engineering to LLMs, evals, RAG, AI agents and production.`,
})

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbList([
          { name: 'Home', path: '/' },
          { name: 'Roadmap', path: '/roadmap' },
        ])}
      />
      <RoadmapContent />
    </>
  )
}
