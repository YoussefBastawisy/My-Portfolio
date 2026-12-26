export type ProjectArtKind = 'trace' | 'loop' | 'weights' | 'charts' | 'sql' | 'index'

interface Point {
  title: string
  text: string
}

export interface Project {
  /** Last part of the project page's address: /projects/[slug] */
  slug: string
  name: string
  subtitle?: string
  /** Which illustration represents the project */
  art: ProjectArtKind
  /** The one fact worth remembering. Must be traceable to the resume. */
  highlight: { value: string; label: string }
  /** One or two sentences for the project list and for search results */
  summary: string
  /** Opening paragraph of the project page */
  description: string
  company: string
  date: string
  tags: string[]
  /** The parts of the system, in the order they matter. Resume facts only. */
  steps: Point[]
  /** Further facts that are not part of the main flow. Resume facts only. */
  details: Point[]
}

const projectsData: Project[] = [
  {
    slug: 'laam',
    name: 'Laam',
    subtitle: 'Arabic RAG Assistant',
    art: 'trace',
    highlight: { value: '0.96', label: 'hit@8 on the evaluation set' },
    company: 'Restart Technology',
    date: 'May 2026',
    summary:
      'An Arabic assistant that answers from the platform’s own knowledge base, running on a model, embeddings and vector database I host myself.',
    description:
      'An end-to-end Arabic RAG assistant grounded in the platform’s knowledge base. I engineered the full retrieval pipeline, from OCR to reranking, and self-hosted the entire serving stack in production.',
    tags: ['RAG', 'vLLM', 'Qdrant', 'TEI Embeddings', 'FastAPI', 'Tesseract OCR', 'GCP', 'Caddy'],
    steps: [
      {
        title: 'Read the documents',
        text: 'A Tesseract OCR pipeline turns 47 Ministry of Education PDFs into text. Semantic chunking then splits that text into 2,800 indexed chunks.',
      },
      {
        title: 'Find the right passage',
        text: 'TEI embeddings and Qdrant pull the candidates, a cross-encoder reranks them, and deduplication removes repeats. The result is a hit@8 of 0.96: for 96% of the evaluation questions, the right passage is among the top eight.',
      },
      {
        title: 'Answer in Arabic',
        text: 'A vLLM-served model writes the answer from those passages and streams it over SSE as it is generated.',
      },
    ],
    details: [
      {
        title: 'Live data',
        text: 'JWT-secured function calling reads live records from the platform’s Laravel API.',
      },
      {
        title: 'Human handoff',
        text: 'A HubSpot bridge passes the conversation to a person.',
      },
      {
        title: 'Hosting',
        text: 'The model, embeddings and vector database run on an NVIDIA Tesla T4 on Google Cloud, over HTTPS behind Caddy.',
      },
      {
        title: 'Operations',
        text: 'Production observability, and automated daily backups of the vector store.',
      },
    ],
  },
  {
    slug: 'super-agent',
    name: 'Super Agent',
    subtitle: 'General-purpose agent',
    art: 'loop',
    highlight: { value: 'Multi-step', label: 'planning, retrieval and execution in one loop' },
    company: 'Cycls',
    date: 'Mar 2026',
    summary:
      'A general-purpose agent that plans, searches, runs code and edits files until a multi-step objective is done.',
    description:
      'A general-purpose agentic loop with isolated code execution, file creation and editing, and web search. It works across research, business and reasoning tasks.',
    tags: ['Cycls SDK', 'Agentic Orchestration', 'Code Execution', 'Web Search', 'RAG'],
    steps: [
      {
        title: 'Plan',
        text: 'The agent takes a multi-step objective and works out the steps on its own.',
      },
      {
        title: 'Retrieve',
        text: 'RAG, deep search and web search are built into the orchestrator, so the agent can look things up at any step.',
      },
      {
        title: 'Act',
        text: 'It runs code in isolation, and creates and edits files.',
      },
    ],
    details: [
      {
        title: 'Range',
        text: 'One loop serves research, business and reasoning tasks.',
      },
      {
        title: 'Isolation',
        text: 'Generated code runs in its own isolated environment.',
      },
    ],
  },
  {
    slug: 'bid-evaluation-expert',
    name: 'Bid Evaluation Expert',
    subtitle: 'Technical and financial scoring',
    art: 'weights',
    highlight: { value: '100%', label: 'is what the scoring weights must add up to' },
    company: 'Cycls',
    date: 'Jan 2026',
    summary:
      'An agent that scores technical and financial bids with a validated formula, then documents each evaluation.',
    description:
      'A structured-output, function-calling agent that evaluates technical and financial bids with a weighted scoring formula, and produces a separate documented evaluation per approved standards.',
    tags: ['Cycls SDK', 'Claude Sonnet', 'Function Calling', 'Structured Output', 'openpyxl'],
    steps: [
      {
        title: 'Score',
        text: 'Technical and financial bids are evaluated with a weighted scoring formula.',
      },
      {
        title: 'Validate',
        text: 'A check makes sure the weights add up to 100%.',
      },
      {
        title: 'Document',
        text: 'Each evaluation is written up separately, following the approved standards.',
      },
    ],
    details: [
      {
        title: 'Excel output',
        text: 'A typed tool generates a ready-to-fill, multi-sheet workbook covering the five official local-content mechanisms.',
      },
      {
        title: 'Composable skills',
        text: 'Evaluation skills are separate pieces, combined and injected into the system prompt.',
      },
    ],
  },
  {
    slug: 'tasibot',
    name: 'TasiBot',
    subtitle: 'Saudi Market Analyst',
    art: 'charts',
    highlight: { value: '400+', label: 'TASI-listed stocks covered with live data' },
    company: 'Cycls',
    date: 'Dec 2025',
    summary:
      'A stock analyst for the Saudi market that works from live data and answers with charts as well as text.',
    description:
      'An agentic stock analyst covering 400+ TASI-listed stocks, from live quotes and technical signals to dividends and breaking disclosures.',
    tags: ['Cycls SDK', 'Claude Skills', 'Live Data', 'Chart.js', 'QuickChart'],
    steps: [
      {
        title: 'Clarify',
        text: 'A dedicated tool lets the agent ask a clarifying question before it answers.',
      },
      {
        title: 'Look up the market',
        text: 'A skills-based data layer covers live quotes, technical signals, scoring, gainers and losers, dividends, social sentiment, watchlists and disclosures.',
      },
      {
        title: 'Show the answer',
        text: 'A chart tool renders interactive bar, line, pie and doughnut charts through QuickChart.',
      },
    ],
    details: [
      {
        title: 'Coverage',
        text: 'More than 400 stocks listed on TASI, the main index of the Saudi market.',
      },
      {
        title: 'Structure',
        text: 'Market data is organised as Claude Skills.',
      },
    ],
  },
  {
    slug: 'haseef',
    name: 'Haseef',
    subtitle: 'Saudi Legal Assistant',
    art: 'sql',
    highlight: { value: 'Read-only', label: 'SQL access, with row caps and statement timeouts' },
    company: 'Cycls',
    date: 'Oct 2025',
    summary:
      'A legal assistant that searches laws and court cases through a SQL tool that can read the database but never change it.',
    description:
      'A specialized legal assistant that retrieves over a structured Postgres database of laws and court cases, through a guarded, read-only SQL tool.',
    tags: ['Cycls SDK', 'Text-to-SQL RAG', 'Postgres FTS', 'Tool Use'],
    steps: [
      {
        title: 'Guard the database',
        text: 'Only SELECT and WITH statements get through, on public views only, with row caps and statement timeouts.',
      },
      {
        title: 'Rank every search',
        text: 'Full-text search over laws and court cases always returns ranked results.',
      },
      {
        title: 'Keep the context small',
        text: 'Payloads are capped and long laws or cases spill to a file, so they never bloat the context.',
      },
    ],
    details: [
      {
        title: 'Dates',
        text: 'Handles both Hijri and Gregorian dates.',
      },
      {
        title: 'Templates',
        text: 'Kept in sync for each workspace.',
      },
    ],
  },
  {
    slug: 'local-content-expert',
    name: 'Local Content Expert',
    subtitle: 'Regulatory questions, Arabic first',
    art: 'index',
    highlight: { value: 'Index-first', label: 'retrieval over a curated source index' },
    company: 'Cycls',
    date: 'Aug 2025',
    summary:
      'An Arabic-first agent for local-content regulations that checks a curated index before it searches any further.',
    description:
      'An Arabic-first agent that answers local-content regulatory questions through index-first RAG over a curated source index.',
    tags: ['Cycls SDK', 'Source-Index RAG', 'Structured UI Tools', 'Sandbox Tools'],
    steps: [
      {
        title: 'Check the index first',
        text: 'The agent consults a curated source index before any exploratory search, which keeps retrieval grounded and accurate.',
      },
      {
        title: 'Clean the history',
        text: 'Conversation history is sanitized on every turn, which stabilizes retrieval and shrinks the context.',
      },
      {
        title: 'Present it clearly',
        text: 'Answers can include tables, steps and callouts, rendered through JSON-Schema UI tools.',
      },
    ],
    details: [
      {
        title: 'Language',
        text: 'Built for Arabic first.',
      },
    ],
  },
]

export default projectsData
