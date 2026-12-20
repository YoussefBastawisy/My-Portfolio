// Single source for the skills list. Keep aligned with the resume PDF.
const skills: { label: string; items: string[] }[] = [
  {
    label: 'Agent frameworks',
    items: [
      'Pydantic AI',
      'LangGraph',
      'LangChain',
      'LlamaIndex',
      'Claude Agent SDK',
      'Cycls SDK',
      'Hugging Face',
    ],
  },
  {
    label: 'LLM techniques',
    items: [
      'RAG',
      'Function calling and tool use',
      'Multi-agent orchestration',
      'Structured outputs',
      'Prompt engineering',
      'Embeddings and reranking',
      'Semantic search',
    ],
  },
  {
    label: 'Retrieval and serving',
    items: ['Qdrant', 'ChromaDB', 'vLLM', 'TEI', 'Tesseract OCR', 'SSE streaming'],
  },
  {
    label: 'Backend and MLOps',
    items: [
      'FastAPI',
      'Streamlit',
      'n8n',
      'Docker',
      'Modal',
      'Google Cloud',
      'Caddy',
      'Git',
      'Linux',
    ],
  },
  {
    label: 'Machine learning',
    items: ['scikit-learn', 'TensorFlow', 'Keras', 'Transformers', 'NLTK', 'spaCy'],
  },
  {
    label: 'Data',
    items: ['Python', 'SQL', 'R', 'PostgreSQL', 'MongoDB', 'Power BI', 'Tableau', 'Plotly'],
  },
]

export default skills
