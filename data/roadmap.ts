export interface Topic {
  name: string
  subtopics: string[]
  resources: { title: string; link: string }[]
}

export interface Phase {
  number: number
  title: string
  duration: string
  /** What to build before moving on. It should be possible to say whether it is done. */
  project: { title: string; text: string }
  categories: { name: string; difficulty: string; topics: Topic[] }[]
}

/** The year the roadmap is written for, and when it was last checked */
export const edition = { year: 2027, updated: 'December 2026' }

const phases: Phase[] = [
  {
    number: 1,
    title: 'Foundations',
    duration: '1 to 2 months',
    project: {
      title: 'A command-line assistant',
      text: 'Call an LLM API, stream the answer to the terminal, and publish the code on GitHub with a clear README.',
    },
    categories: [
      {
        name: 'Programming',
        difficulty: 'Beginner',
        topics: [
          {
            name: 'Python',
            subtopics: [
              'Data Types & Control Flow',
              'Functions & OOP',
              'Async & Type Hints',
              'Virtual Envs & Packaging',
            ],
            resources: [
              { title: 'Python for Everybody', link: 'https://www.py4e.com/' },
              { title: 'The Python Tutorial', link: 'https://docs.python.org/3/tutorial/' },
              { title: 'uv Documentation', link: 'https://docs.astral.sh/uv/' },
            ],
          },
          {
            name: 'Version Control',
            subtopics: ['Git Basics', 'Branches & Pull Requests', 'GitHub Workflow'],
            resources: [
              { title: 'Git Documentation', link: 'https://git-scm.com/doc' },
              { title: 'GitHub Skills', link: 'https://skills.github.com/' },
            ],
          },
        ],
      },
      {
        name: 'First Contact with AI',
        difficulty: 'Beginner',
        topics: [
          {
            name: 'Your First LLM App',
            subtopics: [
              'Calling an LLM API',
              'Streaming Responses',
              'Keeping API Keys Safe',
              'A Simple UI (Streamlit)',
            ],
            resources: [
              {
                title: 'Get Started with Claude',
                link: 'https://platform.claude.com/docs/en/get-started',
              },
              {
                title: 'OpenAI Quickstart',
                link: 'https://developers.openai.com/api/docs/quickstart',
              },
            ],
          },
        ],
      },
      {
        name: 'Computer Science',
        difficulty: 'Beginner',
        topics: [
          {
            name: 'Data Structures & Algorithms',
            subtopics: ['Arrays & Hashing', 'Big-O Notation', 'Recursion', 'Trees & Graphs'],
            resources: [
              { title: 'Harvard CS50', link: 'https://cs50.harvard.edu/x/' },
              { title: 'NeetCode', link: 'https://neetcode.io/' },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 2,
    title: 'Software Engineering',
    duration: '1 to 2 months',
    project: {
      title: 'A tested, deployed API',
      text: 'Turn your assistant into a FastAPI service with a database, tests and automated checks, live on the internet. Use a coding agent to help, and review every change it makes.',
    },
    categories: [
      {
        name: 'Backend',
        difficulty: 'Intermediate',
        topics: [
          {
            name: 'APIs & Services',
            subtopics: ['REST & FastAPI', 'Authentication', 'Background Jobs', 'Error Handling'],
            resources: [
              { title: 'FastAPI Tutorial', link: 'https://fastapi.tiangolo.com/tutorial/' },
            ],
          },
          {
            name: 'SQL & Databases',
            subtopics: ['Joins & Aggregations', 'Window Functions', 'Schema Design', 'PostgreSQL'],
            resources: [
              { title: 'SQLBolt', link: 'https://sqlbolt.com/' },
              {
                title: 'PostgreSQL Tutorial',
                link: 'https://www.postgresql.org/docs/current/tutorial.html',
              },
            ],
          },
        ],
      },
      {
        name: 'Quality & Delivery',
        difficulty: 'Intermediate',
        topics: [
          {
            name: 'Testing & Deployment',
            subtopics: ['Unit & Integration Tests', 'CI/CD', 'Docker', 'Cloud Basics'],
            resources: [
              {
                title: 'pytest: Get Started',
                link: 'https://docs.pytest.org/en/stable/getting-started.html',
              },
              { title: 'GitHub Actions', link: 'https://docs.github.com/en/actions' },
              { title: 'Docker: Get Started', link: 'https://docs.docker.com/get-started/' },
            ],
          },
          {
            name: 'System Design',
            subtopics: [
              'Cost, Speed & Reliability Trade-offs',
              'Caching & Queues',
              'Choosing a Data Store',
            ],
            resources: [
              {
                title: 'System Design Primer',
                link: 'https://github.com/donnemartin/system-design-primer',
              },
            ],
          },
        ],
      },
      {
        name: 'Coding Agents',
        difficulty: 'Intermediate',
        topics: [
          {
            name: 'Building with Coding Agents',
            subtopics: [
              'Writing Clear Specs',
              'Planning Before Coding',
              'Managing Context',
              'Reviewing & Verifying the Work',
            ],
            resources: [
              {
                title: 'Claude Code: Best Practices',
                link: 'https://code.claude.com/docs/en/best-practices',
              },
              { title: 'AGENTS.md', link: 'https://agents.md/' },
              { title: 'GitHub Spec Kit', link: 'https://github.com/github/spec-kit' },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 3,
    title: 'Data & Machine Learning',
    duration: '2 to 3 months',
    project: {
      title: 'A model you can explain',
      text: 'Train a classifier on a real dataset, beat a simple baseline, and write down where it fails and why.',
    },
    categories: [
      {
        name: 'Math & Data',
        difficulty: 'Intermediate',
        topics: [
          {
            name: 'Core Math',
            subtopics: ['Linear Algebra', 'Calculus & Gradients', 'Probability & Statistics'],
            resources: [
              {
                title: '3Blue1Brown: Linear Algebra',
                link: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab',
              },
              {
                title: 'Khan Academy: Statistics',
                link: 'https://www.khanacademy.org/math/statistics-probability',
              },
            ],
          },
          {
            name: 'Python Data Stack',
            subtopics: ['NumPy', 'Pandas', 'Data Cleaning', 'Feature Engineering'],
            resources: [
              { title: 'Kaggle: Pandas', link: 'https://www.kaggle.com/learn/pandas' },
              { title: 'Pandas Documentation', link: 'https://pandas.pydata.org/docs/' },
            ],
          },
        ],
      },
      {
        name: 'Machine Learning',
        difficulty: 'Intermediate',
        topics: [
          {
            name: 'Supervised & Unsupervised Learning',
            subtopics: [
              'Regression & Classification',
              'Gradient Boosting (XGBoost)',
              'Clustering & PCA',
              'Model Evaluation & Error Analysis',
            ],
            resources: [
              {
                title: 'Andrew Ng: Machine Learning',
                link: 'https://www.coursera.org/specializations/machine-learning-introduction',
              },
              {
                title: 'scikit-learn User Guide',
                link: 'https://scikit-learn.org/stable/user_guide.html',
              },
            ],
          },
        ],
      },
      {
        name: 'Deep Learning',
        difficulty: 'Advanced',
        topics: [
          {
            name: 'Neural Networks',
            subtopics: [
              'Backpropagation & Optimizers',
              'PyTorch',
              'CNNs & Sequence Models',
              'Transfer Learning',
            ],
            resources: [
              { title: 'fast.ai: Practical Deep Learning', link: 'https://course.fast.ai/' },
              { title: 'PyTorch Tutorials', link: 'https://docs.pytorch.org/tutorials/' },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 4,
    title: 'LLMs & Evals',
    duration: '2 months',
    project: {
      title: 'An AI feature with its own test set',
      text: 'Extract structured data from messy text. Label at least 50 examples, then use them to prove that a prompt change made the results better, not just different.',
    },
    categories: [
      {
        name: 'Understanding LLMs',
        difficulty: 'Advanced',
        topics: [
          {
            name: 'How LLMs Work',
            subtopics: [
              'Attention & Transformers',
              'Tokenization',
              'Embeddings',
              'Sampling & Decoding',
              'Reasoning Models',
            ],
            resources: [
              {
                title: 'The Illustrated Transformer',
                link: 'https://jalammar.github.io/illustrated-transformer/',
              },
              {
                title: 'Karpathy: Zero to Hero',
                link: 'https://karpathy.ai/zero-to-hero.html',
              },
              {
                title: 'Hugging Face LLM Course',
                link: 'https://huggingface.co/learn/llm-course',
              },
            ],
          },
          {
            name: 'Choosing a Model',
            subtopics: [
              'Closed vs Open Models',
              'Quality, Speed & Price',
              'Images, Audio & Documents',
              'Switching Models Safely',
            ],
            resources: [
              { title: 'Artificial Analysis', link: 'https://artificialanalysis.ai/' },
              {
                title: 'Claude: Vision',
                link: 'https://platform.claude.com/docs/en/build-with-claude/vision',
              },
            ],
          },
        ],
      },
      {
        name: 'Working with LLMs',
        difficulty: 'Intermediate',
        topics: [
          {
            name: 'Prompt & Context Engineering',
            subtopics: [
              'Clear Instructions & Examples',
              'Structured Outputs',
              'Deciding What the Model Sees',
              'Prompt Caching',
            ],
            resources: [
              {
                title: 'Anthropic: Prompt Engineering',
                link: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview',
              },
              {
                title: 'Anthropic: Context Engineering',
                link: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
              },
              { title: 'OpenAI Cookbook', link: 'https://developers.openai.com/cookbook' },
            ],
          },
        ],
      },
      {
        name: 'Evaluation',
        difficulty: 'Advanced',
        topics: [
          {
            name: 'LLM Evals',
            subtopics: [
              'Error Analysis',
              'Golden Datasets',
              'LLM-as-a-Judge',
              'Regression Testing',
            ],
            resources: [
              {
                title: 'Hamel Husain: Evals FAQ',
                link: 'https://hamel.dev/blog/posts/evals-faq/',
              },
              {
                title: 'OpenAI: Evaluation Best Practices',
                link: 'https://developers.openai.com/api/docs/guides/evaluation-best-practices',
              },
              {
                title: 'Promptfoo Documentation',
                link: 'https://www.promptfoo.dev/docs/intro/',
              },
            ],
          },
        ],
      },
      {
        name: 'Fine-tuning',
        difficulty: 'Advanced',
        topics: [
          {
            name: 'Customizing Open Models',
            subtopics: [
              'When Not to Fine-tune',
              'LoRA / PEFT',
              'Quantization',
              'Open Models (Llama, Qwen)',
            ],
            resources: [
              { title: 'Hugging Face PEFT', link: 'https://huggingface.co/docs/peft' },
              { title: 'Unsloth Documentation', link: 'https://unsloth.ai/docs' },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 5,
    title: 'RAG & Retrieval',
    duration: '1 to 2 months',
    project: {
      title: 'An assistant over real documents',
      text: 'Ingest real PDFs, answer questions with sources, and publish your hit@k before and after reranking.',
    },
    categories: [
      {
        name: 'Retrieval Foundations',
        difficulty: 'Intermediate',
        topics: [
          {
            name: 'Embeddings & Vector Search',
            subtopics: [
              'Embedding Models',
              'Vector Databases (Qdrant, Chroma)',
              'Similarity Search',
              'Hybrid Search',
            ],
            resources: [
              { title: 'Qdrant Documentation', link: 'https://qdrant.tech/documentation/' },
              { title: 'Pinecone: Learn', link: 'https://www.pinecone.io/learn/' },
            ],
          },
          {
            name: 'Document Processing',
            subtopics: ['OCR', 'Tables & Layout', 'Chunking Strategies', 'Metadata'],
            resources: [
              {
                title: 'Docling Documentation',
                link: 'https://docling-project.github.io/docling/',
              },
              { title: 'Tesseract OCR', link: 'https://tesseract-ocr.github.io/' },
            ],
          },
        ],
      },
      {
        name: 'Building RAG',
        difficulty: 'Advanced',
        topics: [
          {
            name: 'RAG Pipelines',
            subtopics: [
              'Reranking (Cross-Encoders)',
              'Query Rewriting',
              'Deduplication',
              'Citing Sources',
            ],
            resources: [
              {
                title: 'LlamaIndex Documentation',
                link: 'https://developers.llamaindex.ai/python/framework/',
              },
              {
                title: 'Anthropic: Contextual Retrieval',
                link: 'https://www.anthropic.com/engineering/contextual-retrieval',
              },
            ],
          },
          {
            name: 'Agentic RAG',
            subtopics: ['Search as a Tool', 'Multi-step Retrieval', 'GraphRAG', 'Text-to-SQL'],
            resources: [
              {
                title: 'LangChain: RAG with Deep Agents',
                link: 'https://docs.langchain.com/oss/python/deepagents/rag',
              },
              { title: 'Microsoft GraphRAG', link: 'https://microsoft.github.io/graphrag/' },
            ],
          },
        ],
      },
      {
        name: 'Evaluation',
        difficulty: 'Advanced',
        topics: [
          {
            name: 'RAG Evaluation',
            subtopics: [
              'hit@k / MRR / nDCG',
              'Faithfulness & Relevance',
              'Testing Retrieval on Its Own',
            ],
            resources: [{ title: 'RAGAS Documentation', link: 'https://docs.ragas.io/' }],
          },
        ],
      },
      {
        name: 'Arabic AI',
        difficulty: 'Advanced',
        topics: [
          {
            name: 'Building for Arabic',
            subtopics: [
              'Text Normalization',
              'Dialects vs Standard Arabic',
              'Arabic OCR',
              'Testing Models in Arabic',
            ],
            resources: [
              { title: 'How I built Laam', link: '/projects/laam' },
              { title: 'CAMeL Tools', link: 'https://camel-tools.readthedocs.io/en/latest/' },
              {
                title: 'Arabic RAG Leaderboard',
                link: 'https://huggingface.co/blog/Navid-AI/arabic-rag-leaderboard',
              },
              {
                title: 'KITAB-Bench: Arabic OCR',
                link: 'https://huggingface.co/papers/2502.14949',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 6,
    title: 'AI Agents',
    duration: '2 to 3 months',
    project: {
      title: 'An agent you can trust',
      text: 'Give it at least three tools, one of them through MCP. Run its code in a sandbox, ask for approval before risky actions, then attack it yourself with prompt injection.',
    },
    categories: [
      {
        name: 'Agent Fundamentals',
        difficulty: 'Advanced',
        topics: [
          {
            name: 'Building Agents',
            subtopics: [
              'The Agent Loop',
              'Tool Design',
              'Memory & State',
              'Human-in-the-Loop',
              'When a Workflow Is Enough',
            ],
            resources: [
              {
                title: 'Anthropic: Building Effective Agents',
                link: 'https://www.anthropic.com/engineering/building-effective-agents',
              },
              {
                title: 'Pydantic AI Documentation',
                link: 'https://pydantic.dev/docs/ai/overview/',
              },
              {
                title: 'LangGraph Documentation',
                link: 'https://docs.langchain.com/oss/python/langgraph/overview',
              },
              {
                title: 'Claude Agent SDK',
                link: 'https://code.claude.com/docs/en/agent-sdk/overview',
              },
            ],
          },
        ],
      },
      {
        name: 'Tools & Standards',
        difficulty: 'Intermediate',
        topics: [
          {
            name: 'MCP & Agent Skills',
            subtopics: [
              'Using MCP Servers',
              'Building Your Own MCP Server',
              'Packaging Know-how as Skills',
              'Agent-to-Agent (A2A)',
            ],
            resources: [
              {
                title: 'Model Context Protocol',
                link: 'https://modelcontextprotocol.io/docs/getting-started/intro',
              },
              { title: 'Agent Skills', link: 'https://agentskills.io/home' },
              { title: 'A2A Protocol', link: 'https://a2a-protocol.org/latest/' },
            ],
          },
          {
            name: 'Execution & Automation',
            subtopics: ['Code Sandboxes', 'Web Search & Browsing', 'Workflow Automation (n8n)'],
            resources: [
              { title: 'Modal Sandboxes', link: 'https://modal.com/docs/guide/sandboxes' },
              { title: 'n8n Documentation', link: 'https://docs.n8n.io/' },
            ],
          },
        ],
      },
      {
        name: 'Safety & Evaluation',
        difficulty: 'Advanced',
        topics: [
          {
            name: 'Agent Security',
            subtopics: [
              'Prompt Injection',
              'Least-privilege Tools',
              'Approvals for Risky Actions',
              'Private Data Leaks',
            ],
            resources: [
              {
                title: 'OWASP Top 10 for Agentic Apps',
                link: 'https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/',
              },
              {
                title: 'Simon Willison: The Lethal Trifecta',
                link: 'https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/',
              },
            ],
          },
          {
            name: 'Agent Evals',
            subtopics: [
              'Task Success',
              'Checking Each Step',
              'Tool-call Accuracy',
              'Cost per Task',
            ],
            resources: [
              {
                title: 'Anthropic: Evals for AI Agents',
                link: 'https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents',
              },
            ],
          },
        ],
      },
      {
        name: 'Orchestration',
        difficulty: 'Expert',
        topics: [
          {
            name: 'Multi-Agent Systems',
            subtopics: [
              'Orchestrator and Workers',
              'Planning & Delegation',
              'Long-running Tasks',
              'When One Agent Is Better',
            ],
            resources: [
              {
                title: 'Anthropic: Multi-Agent Research System',
                link: 'https://www.anthropic.com/engineering/multi-agent-research-system',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 7,
    title: 'Production & Product',
    duration: 'Ongoing',
    project: {
      title: 'Something people use',
      text: 'Put one project in front of real users for a month. Track cost, speed and failures, then fix the biggest problem you find.',
    },
    categories: [
      {
        name: 'Serving',
        difficulty: 'Advanced',
        topics: [
          {
            name: 'Model Serving',
            subtopics: [
              'vLLM / TEI',
              'Serverless GPU (Modal)',
              'Reverse Proxy (Caddy)',
              'Scaling & Fallbacks',
            ],
            resources: [
              { title: 'vLLM Documentation', link: 'https://docs.vllm.ai/en/latest/' },
              { title: 'Modal Documentation', link: 'https://modal.com/docs' },
            ],
          },
        ],
      },
      {
        name: 'Operations',
        difficulty: 'Advanced',
        topics: [
          {
            name: 'LLMOps',
            subtopics: [
              'Tracing',
              'Cost & Latency Monitoring',
              'Evals on Live Traffic',
              'Prompt Versioning',
            ],
            resources: [
              { title: 'Langfuse Documentation', link: 'https://langfuse.com/docs' },
              {
                title: 'LangSmith Documentation',
                link: 'https://docs.langchain.com/langsmith/observability',
              },
            ],
          },
          {
            name: 'Security & Governance',
            subtopics: ['PII & Data Privacy', 'Guardrails', 'Rate Limiting', 'Audit Logs'],
            resources: [
              { title: 'OWASP Top 10 for LLMs', link: 'https://genai.owasp.org/llm-top-10/' },
              {
                title: 'NIST AI Risk Framework',
                link: 'https://www.nist.gov/itl/ai-risk-management-framework',
              },
            ],
          },
        ],
      },
      {
        name: 'Product Sense',
        difficulty: 'Intermediate',
        topics: [
          {
            name: 'Choosing What to Build',
            subtopics: [
              'Talking to Users',
              'Starting Small',
              'Designing for Mistakes',
              'Measuring Real Value',
            ],
            resources: [
              { title: 'Google PAIR Guidebook', link: 'https://pair.withgoogle.com/guidebook/' },
              {
                title: 'Chip Huyen: AI Engineering Resources',
                link: 'https://github.com/chiphuyen/aie-book',
              },
            ],
          },
        ],
      },
    ],
  },
]

export const tips: { title: string; items: string[] }[] = [
  {
    title: 'How to learn it',
    items: [
      'Finish the project before you start the next phase',
      'Learn one framework well, because the ideas carry over',
      'Measure first, then change the prompt',
      'Go to the official docs before the tutorial',
      'Share what you build, with numbers',
    ],
  },
  {
    title: 'Tools to start with',
    items: [
      'Python, FastAPI and Docker',
      'The Claude or OpenAI API, and one agent framework',
      'A coding agent you review carefully',
      'A vector database, such as Qdrant or Chroma',
      'Langfuse for tracing, Promptfoo for evals',
    ],
  },
  {
    title: 'What to skip for now',
    items: [
      'Training a large model from scratch',
      'Trying every new framework',
      'Several agents, until one agent isn’t enough',
      'Fine-tuning, until prompts and RAG fall short',
      'Switching models at every release',
    ],
  },
]

export default phases
