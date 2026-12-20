import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const services = [
  {
    title: 'Agents and orchestration',
    description:
      'Stateful, tool-aware agents that plan, retrieve and act over several steps, with typed tools and structured outputs.',
    tools: 'Pydantic AI, LangGraph, Claude Agent SDK, Cycls SDK',
  },
  {
    title: 'Retrieval',
    description:
      'RAG pipelines from raw documents to ranked context: OCR, semantic chunking, embeddings, cross-encoder reranking and evaluation.',
    tools: 'LlamaIndex, Qdrant, ChromaDB, TEI',
  },
  {
    title: 'Serving and operations',
    description:
      'Self-hosted models, streaming APIs, serverless deployment, observability and backups, from prototype to live service.',
    tools: 'vLLM, FastAPI, Modal, Docker, Google Cloud',
  },
  {
    title: 'Teaching',
    description:
      'Hands-on training in agentic AI, Python and machine learning, built around real projects that learners ship themselves.',
    tools: 'Kayfa Academy, Arabian Academy',
  },
]

export default function Services() {
  return (
    <section className="grid gap-12 py-20 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-28">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading
          title="What I do"
          description="I own the whole path: the agent, the retrieval behind it, and the service it runs on."
        />
      </div>
      <div className="divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
        {services.map((service) => (
          <Reveal key={service.title} className="py-8">
            <h3 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
              {service.title}
            </h3>
            <p className="mt-3 max-w-xl leading-relaxed text-gray-600 dark:text-gray-400">
              {service.description}
            </p>
            <p className="mt-4 font-mono text-xs leading-relaxed text-gray-500 dark:text-gray-400">
              {service.tools}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
