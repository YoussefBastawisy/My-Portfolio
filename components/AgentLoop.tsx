import SectionHeading from './SectionHeading'

// Delays are when the travelling light reaches each step, within a 12s turn.
const steps = [
  {
    label: 'Plan',
    description: 'Break the goal into steps, and ask a question when the request is unclear.',
    position: 'top-[14.6%] left-[14.6%]',
    delay: '-5.7s',
  },
  {
    label: 'Retrieve',
    description: 'Pull grounded context from documents, databases or the web before answering.',
    position: 'top-[14.6%] left-[85.4%]',
    delay: '-2.7s',
  },
  {
    label: 'Act',
    description: 'Call typed tools, run code in isolation, and return structured outputs.',
    position: 'top-[85.4%] left-[85.4%]',
    delay: '-11.7s',
  },
  {
    label: 'Check',
    description:
      'Validate outputs against fixed rules, and measure retrieval on an evaluation set.',
    position: 'top-[85.4%] left-[14.6%]',
    delay: '-8.7s',
  },
]

export default function AgentLoop() {
  return (
    <section className="agent-loop grid items-center gap-14 py-20 lg:grid-cols-[7fr_5fr] lg:gap-20 lg:py-28">
      <div>
        <SectionHeading
          title="How my agents work"
          description="A simple loop, repeated until the goal is met."
        />
        <ol className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {steps.map((step) => (
            <li key={step.label}>
              <h3 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
                {step.label}
              </h3>
              <p className="mt-2 leading-relaxed text-pretty text-gray-600 dark:text-gray-400">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div aria-hidden className="relative mx-auto aspect-square w-full max-w-72 sm:max-w-sm">
        <svg
          viewBox="0 0 400 400"
          fill="none"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <circle cx="200" cy="200" r="200" className="stroke-gray-300 dark:stroke-gray-700" />
          <g className="agent-loop-light">
            <circle
              cx="200"
              cy="200"
              r="200"
              pathLength="100"
              strokeDasharray="10 90"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="stroke-primary-500 dark:stroke-primary-400"
            />
          </g>
        </svg>
        <p className="font-display absolute inset-0 flex items-center justify-center text-center text-3xl leading-tight tracking-tight sm:text-4xl">
          One goal,
          <br />
          many turns
        </p>
        {steps.map((step) => (
          <span
            key={step.label}
            style={{ animationDelay: step.delay }}
            className={`agent-loop-step absolute -translate-x-1/2 -translate-y-1/2 rounded-full border bg-gray-50 px-4 py-1.5 font-mono text-xs lowercase dark:bg-gray-950 ${step.position}`}
          >
            {step.label}
          </span>
        ))}
      </div>
    </section>
  )
}
