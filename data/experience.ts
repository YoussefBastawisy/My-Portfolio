export interface Role {
  title: string
  company: string
  period: string
  location: string
  description: string
  current?: boolean
}

const experience: Role[] = [
  {
    title: 'Agentic AI Instructor',
    company: 'Kayfa Academy',
    period: 'Jun 2026 – Present',
    location: 'Cairo, Egypt',
    current: true,
    description:
      'Deliver hands-on training in agentic AI, covering RAG, multi-agent systems, AI workflows, and production deployment. Mentor learners building and deploying AI applications and autonomous agents.',
  },
  {
    title: 'AI Engineer',
    company: 'Restart Technology (Laam)',
    period: 'Apr 2026 – Present',
    location: 'Egypt',
    current: true,
    description:
      'Build and ship production LLM systems end to end: RAG pipelines, function calling and tool use, model serving, vector databases, deployment, observability, and reliability. Own the full lifecycle from prototype to live service.',
  },
  {
    title: 'Applied AI Engineer',
    company: 'Cycls',
    period: 'Aug 2025 – Present',
    location: 'Egypt',
    current: true,
    description:
      "Build and ship conversational and agentic applications on the company's platform. Connect agents to external APIs and data sources through function calling, and deploy to serverless infrastructure on Modal.",
  },
  {
    title: 'Data Science Instructor',
    company: 'Arabian Academy',
    period: 'Aug 2025 – Present',
    location: 'Egypt',
    current: true,
    description:
      'Deliver hands-on training in Python, data analysis, and machine learning, and design project-based curricula around real-world problems.',
  },
  {
    title: 'Machine Learning Intern',
    company: 'ZA Tech',
    period: 'Jul 2024 – Sep 2024',
    location: 'Egypt',
    description:
      'Designed and evaluated predictive models for insurance and fintech use cases. Preprocessed real-world datasets and tuned performance through cross-validation and hyperparameter search.',
  },
  {
    title: 'Data Science Intern',
    company: 'WorldQuant University',
    period: 'Jan 2023 – 2024',
    location: 'Remote',
    description:
      'Built end-to-end ML pipelines with Pandas, scikit-learn, and TensorFlow across finance and health datasets, from data cleaning to model evaluation.',
  },
  {
    title: 'Data Science Instructor',
    company: 'PES, Programmers Elite School',
    period: 'Sep 2022 – Mar 2023',
    location: 'Egypt',
    description:
      'Taught Python, data analysis, and machine learning through live coding and hands-on projects. Designed lesson plans and mentored students on real-world datasets.',
  },
]

export default experience
