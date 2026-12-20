import { ReactNode } from 'react'

interface SectionHeadingProps {
  title: ReactNode
  description?: ReactNode
  as?: 'h1' | 'h2'
}

export default function SectionHeading({
  title,
  description,
  as: Heading = 'h2',
}: SectionHeadingProps) {
  const size = Heading === 'h1' ? 'text-5xl sm:text-6xl lg:text-7xl' : 'text-4xl sm:text-5xl'

  return (
    <div className="max-w-2xl">
      <Heading
        className={`font-display leading-[1.02] font-medium tracking-tight text-balance ${size}`}
      >
        {title}
      </Heading>
      {description && (
        <p className="mt-5 text-lg leading-relaxed text-pretty text-gray-600 dark:text-gray-400">
          {description}
        </p>
      )}
    </div>
  )
}
