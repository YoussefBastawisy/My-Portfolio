import Button from '@/components/Button'

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-start justify-center py-20">
      <p className="text-gray-600 dark:text-gray-400">404, page not found</p>
      <h1 className="font-display mt-4 max-w-3xl text-5xl leading-[1.02] font-medium tracking-tight text-balance sm:text-6xl lg:text-7xl">
        This page got lost in the network.
      </h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-gray-600 dark:text-gray-400">
        It doesn’t exist, or it has moved.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Button href="/">Go home</Button>
        <Button href="/projects" variant="secondary">
          View projects
        </Button>
      </div>
    </div>
  )
}
